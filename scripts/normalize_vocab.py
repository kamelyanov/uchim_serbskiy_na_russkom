# -*- coding: utf-8 -*-
"""Нормализация словаря: одна словоформа на статью + удаление дублей.

Зачем: в словаре встречаются статьи вида «hranu / hrane / hrana — еда».
Для обучения нужна одна каноническая форма (лемма), иначе поиск и карточки
показывают падежные формы, а валидатор ругается на «несколько форм».

Как работает:
  1. Для каждой статьи с « / » берём все словоформы.
  2. Ищем их в srLex 1.3 (инфлекционный лексикон сербского, 6.9 млн форм):
     каждая словоформа даёт лемму, часть речи (UPOS) и частоту.
  3. Часть речи русского перевода определяем через pymorphy3 (если перевод —
     инфинитив или причастие, ждём глагол; иначе существительное и т.п.).
  4. Выбираем лемму, которая чаще встречается среди форм, совпадает по части
     речи с переводом и есть в самих формах.
  5. После нормализации удаляем точные дубли (одинаковые sr и ru), оставляя
     ядро. Омонимы (одно sr, разные ru) сохраняем.

srLex скачивается отдельно (54 МБ, CC BY-SA 4.0):
  https://www.clarin.si/repository/xmlui/bitstream/handle/11356/1233/srLex_v1.3.gz
Положить в scripts/.cache/srLex_v1.3.gz (папка в .gitignore) или передать
путь через --srlex.

По умолчанию — сухой прогон. С --apply перезаписывает файлы словаря.
"""
from __future__ import annotations

import argparse
import gzip
import math
import re
import sys
from pathlib import Path

import pymorphy3

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
VOCAB = ROOT / "src" / "data" / "vocab"
CORE_MARK = "сербско"
DEFAULT_SRLEX = ROOT / "scripts" / ".cache" / "srLex_v1.3.gz"

VERB_POS = {"VERB", "INFN", "PRTS", "GRND"}
ADJ_POS = {"ADJF", "ADJS", "PRTF", "COMP"}
ADV_POS = {"ADVB"}
NUM_POS = {"NUMR"}

POS_SETS = {
    "VERB": {"VERB", "AUX"},
    "ADJ": {"ADJ"},
    "ADV": {"ADV"},
    "NUM": {"NUM"},
    "NOUN": {"NOUN", "PROPN"},
}

morph = pymorphy3.MorphAnalyzer()


def expected_pos(ru: str) -> str:
    """Ожидаемая часть речи перевода (по pymorphy3)."""
    words = re.findall(r"[а-яё-]+", ru.lower())
    if not words:
        return "NOUN"

    def pos(word: str) -> str:
        return morph.parse(word)[0].tag.POS or ""

    # «принимала участие», «было опубликовано» — это глагольные обороты,
    # даже если последнее слово — существительное.
    if pos(words[0]) in VERB_POS:
        return "VERB"
    last = pos(words[-1])
    if last in VERB_POS:
        return "VERB"
    if last in ADJ_POS:
        return "ADJ"
    if last in ADV_POS:
        return "ADV"
    if last in NUM_POS:
        return "NUM"
    return "NOUN"


def parse_entry(raw: str) -> dict | None:
    lead = len(raw) - len(raw.lstrip())
    text = raw.strip()
    d1 = text.find(" - ")
    d2 = text.find(" — ")
    if d1 > 0:
        dash = d1
    elif d2 > 0:
        dash = d2
    else:
        return None
    sr = text[:dash].strip()
    rest = text[dash + 3:].strip()
    pipe = rest.find(" | ")
    if pipe == -1:
        ru = rest
        example = None
    else:
        ru = rest[:pipe].strip()
        example = rest[pipe + 3:].strip()
    return {
        "lead": lead,
        "dash": lead + dash,
        "sr": sr,
        "ru": ru,
        "example": example,
        "forms": [f.strip() for f in sr.split(" / ") if f.strip()],
    }


def load_entries() -> tuple[dict[str, list[str]], list[dict]]:
    files: dict[str, list[str]] = {}
    entries: list[dict] = []
    for path in sorted(VOCAB.glob("*.txt")):
        if path.name == "00-primer.txt":
            continue
        lines = path.read_text(encoding="utf-8").split("\n")
        files[path.name] = lines
        theme = ""
        for idx, raw in enumerate(lines):
            text = raw.strip()
            if not text:
                continue
            if text.startswith("#"):
                header = text.lstrip("#").strip()
                if header.startswith("Тема:"):
                    theme = header[len("Тема:"):].strip()
                elif text.startswith("##"):
                    theme = re.sub(r"\s*\(\d+\)\s*$", "", header).strip()
                continue
            parsed = parse_entry(raw)
            if not parsed:
                continue
            entries.append({"file": path.name, "idx": idx, "raw": raw, "theme": theme, **parsed})
    return files, entries


def load_srlex(path: Path, targets: set[str]) -> dict[str, list[tuple[str, str, float]]]:
    """form -> [(lemma, upos, freq), ...] только для нужных форм."""
    lookup: dict[str, list[tuple[str, str, float]]] = {}
    with gzip.open(path, "rt", encoding="utf-8") as fh:
        for line in fh:
            cols = line.rstrip("\n").split("\t")
            if len(cols) < 8:
                continue
            form = cols[0].lower()
            if form not in targets:
                continue
            try:
                freq = float(cols[6])
            except ValueError:
                freq = 0.0
            lookup.setdefault(form, []).append((cols[1], cols[4], freq))
    return lookup


def choose_lemma(entry: dict, lookup: dict[str, list[tuple[str, str, float]]]) -> tuple[str, dict]:
    forms = entry["forms"]
    expected = expected_pos(entry["ru"])
    flags: set[str] = set()

    candidates: dict[str, dict] = {}
    missing = False
    for i, form in enumerate(forms):
        analyses = lookup.get(form.lower())
        if not analyses:
            missing = True
            continue
        for lemma, upos, freq in analyses:
            cand = candidates.setdefault(
                lemma,
                {"lemma": lemma, "uposes": set(), "forms": set(), "freq": 0.0, "first": i},
            )
            cand["uposes"].add(upos)
            cand["forms"].add(i)
            cand["freq"] += freq
            cand["first"] = min(cand["first"], i)

    if missing:
        flags.add("missing")
    if not candidates:
        flags.add("no_data")
        return forms[0], flags

    def score(cand: dict) -> float:
        pos_match = bool(cand["uposes"] & POS_SETS[expected])
        in_forms = any(f.lower() == cand["lemma"].lower() for f in forms)
        return (
            (12.0 if pos_match else 0.0)
            + 2.0 * len(cand["forms"])
            + (3.0 if in_forms else 0.0)
            + (2.0 if cand["first"] == 0 else 0.0)
            + (2.0 if cand["first"] == 0 and cand["lemma"].lower() == forms[0].lower() else 0.0)
            + math.log10(1.0 + cand["freq"])
        )

    ordered = sorted(
        candidates.values(),
        key=lambda c: (
            -score(c),
            -int(any(f.lower() == c["lemma"].lower() for f in forms)),
            c["first"],
            -c["freq"],
            len(c["lemma"]),
            c["lemma"],
        ),
    )
    best = ordered[0]
    lemma = best["lemma"]
    # В словаре все статьи строчными; не тащим заглавные буквы из srLex
    # (Kamenar, Estonac, NACE — это не имена собственные в наших темах).
    if entry["sr"] == entry["sr"].lower():
        lemma = lemma.lower()
    if not (best["uposes"] & POS_SETS[expected]):
        flags.add("pos_mismatch")
    if not any(f.lower() == lemma.lower() for f in forms):
        flags.add("derived")
    if len(ordered) > 1:
        flags.add("multi_lemma")
    return lemma, flags


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="перезаписать файлы словаря")
    parser.add_argument("--srlex", type=Path, default=DEFAULT_SRLEX, help="путь к srLex_v1.3.gz")
    parser.add_argument("--report", type=Path, help="куда сохранить подробный отчёт")
    args = parser.parse_args()

    if not args.srlex.exists():
        sys.exit(
            f"Нет файла srLex: {args.srlex}\n"
            "Скачайте его (см. docstring) или укажите --srlex."
        )

    files, entries = load_entries()
    multi = [e for e in entries if len(e["forms"]) > 1]
    targets = {f.lower() for e in multi for f in e["forms"]}
    lookup = load_srlex(args.srlex, targets)

    stats = {"multi": len(multi), "changed": 0, "same": 0, "missing_forms": 0}
    flag_counts: dict[str, int] = {}
    changes: list[str] = []
    flagged: list[str] = []

    for e in multi:
        lemma, flags = choose_lemma(e, lookup)
        for flag in flags:
            flag_counts[flag] = flag_counts.get(flag, 0) + 1
        if "missing" in flags:
            stats["missing_forms"] += 1
        if lemma == e["sr"]:
            stats["same"] += 1
        else:
            stats["changed"] += 1
            e["new_sr"] = lemma
            e["new_raw"] = e["raw"][: e["lead"]] + lemma + e["raw"][e["dash"]:]
            changes.append(f'{e["file"]}:{e["idx"] + 1}  {e["sr"]} → {lemma}  — {e["ru"]}')
        if flags - {"multi_lemma"}:
            flagged.append(
                f'{e["file"]}:{e["idx"] + 1}  [{", ".join(sorted(flags))}]  '
                f'{e["sr"]} → {lemma}  — {e["ru"]}'
            )

    # После нормализации — точные дубли (одинаковые sr и ru). Ядро в приоритете.
    groups: dict[tuple[str, str], list[dict]] = {}
    for e in entries:
        sr = e.get("new_sr", e["sr"])
        key = (sr.casefold(), e["ru"].casefold())
        groups.setdefault(key, []).append(e)

    def keep_rank(e: dict) -> tuple:
        return (
            0 if CORE_MARK in e["file"] else 1,
            0 if e["example"] else 1,
            0 if len(e["forms"]) == 1 else 1,
            e["file"],
            e["idx"],
        )

    removed: list[str] = []
    for (sr_key, ru_key), group in groups.items():
        group.sort(key=keep_rank)
        keeper = group[0]
        for e in group[1:]:
            e["deleted"] = True
            removed.append(
                f'{e["file"]}:{e["idx"] + 1}  {e.get("new_sr", e["sr"])} — {e["ru"]}  '
                f'(оставлено {keeper["file"]}:{keeper["idx"] + 1})'
            )

    # Омонимы: одно слово, разные переводы — это не дубли, их не трогаем.
    homonyms: dict[str, set[str]] = {}
    by_sr: dict[str, list[dict]] = {}
    for e in entries:
        if e.get("deleted"):
            continue
        sr_key = e.get("new_sr", e["sr"]).casefold()
        homonyms.setdefault(sr_key, set()).add(e["ru"].casefold())
        by_sr.setdefault(sr_key, []).append(e)
    homonym_count = sum(1 for rus in homonyms.values() if len(rus) > 1)
    homonym_lines = []
    for sr_key, rus in sorted(homonyms.items()):
        if len(rus) < 2:
            continue
        for e in by_sr[sr_key]:
            homonym_lines.append(
                f'{e["file"]}:{e["idx"] + 1}  {e.get("new_sr", e["sr"])} — {e["ru"]}'
            )
        homonym_lines.append("")

    summary = [
        f'Статей с формами « / »: {stats["multi"]}',
        f'  заменено на лемму: {stats["changed"]}',
        f'  уже совпадало с леммой: {stats["same"]}',
        f'  были формы вне srLex: {stats["missing_forms"]}',
        f'Удалено точных дублей: {len(removed)}',
        f'Осталось омонимов (одно слово, разные переводы): {homonym_count}',
        "Флаги: " + ", ".join(f"{k}={v}" for k, v in sorted(flag_counts.items())),
        f'Всего статей до: {len(entries)}',
        f'Всего статей после: {len(entries) - len(removed)}',
    ]
    print("\n".join(summary))

    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        report = ["\n".join(summary), "", "=== ЗАМЕНЫ ===", *changes, "", "=== УДАЛЁННЫЕ ДУБЛИ ===", *removed]
        if homonym_lines:
            report += ["", "=== ОМОНИМЫ (сохранены) ===", *homonym_lines]
        if flagged:
            report += ["", "=== ТРЕБУЮТ ВНИМАНИЯ ===", *flagged]
        args.report.write_text("\n".join(report) + "\n", encoding="utf-8")
        print(f"Отчёт: {args.report}")

    if not args.apply:
        print("\nСухой прогон. Для записи добавьте --apply.")
        return

    for name, lines in files.items():
        new_lines: list[str | None] = list(lines)
        for e in entries:
            if e["file"] != name:
                continue
            if e.get("deleted"):
                new_lines[e["idx"]] = None
            elif "new_raw" in e:
                new_lines[e["idx"]] = e["new_raw"]
        (VOCAB / name).write_text(
            "\n".join(line for line in new_lines if line is not None),
            encoding="utf-8",
        )
    print("\nФайлы словаря перезаписаны.")


if __name__ == "__main__":
    main()
