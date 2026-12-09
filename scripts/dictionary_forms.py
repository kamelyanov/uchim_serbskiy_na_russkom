# -*- coding: utf-8 -*-
"""Приведение словаря к словарным формам.

Что делает:
  * сербские глаголы — в инфинитив (srLex 1.3);
  * сербские существительные — в именительный падеж единственного числа;
  * сербские прилагательные — в мужской род единственного числа;
  * русские однословные переводы — в инфинитив / именительный падеж /
    мужской род (pymorphy3).

Меняются только однозначные случаи: однословная сербская статья и
однословный перевод. Фразы, омонимия и несовпадение частей речи попадают
в отчёт и требуют ручной проверки.

По умолчанию — сухой прогон. С --apply перезаписывает файлы словаря,
с --report сохраняет подробный отчёт.

srLex скачивается отдельно (54 МБ, CC BY-SA 4.0):
  https://www.clarin.si/repository/xmlui/bitstream/handle/11356/1233/srLex_v1.3.gz
Положить в scripts/.cache/srLex_v1.3.gz (папка в .gitignore) или передать
путь через --srlex.
"""
from __future__ import annotations

import argparse
import gzip
import math
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

import pymorphy3

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
VOCAB = ROOT / "src" / "data" / "vocab"
DEFAULT_SRLEX = ROOT / "scripts" / ".cache" / "srLex_v1.3.gz"

VERB_POS = {"VERB", "INFN", "PRTF", "PRTS", "GRND"}
ADJ_POS = {"ADJF", "ADJS", "PRTF", "COMP"}
ADV_POS = {"ADVB"}
NUM_POS = {"NUMR"}
POS_SETS = {
    "VERB": {"VERB", "AUX"},
    "ADJ": {"ADJ"},
    "ADV": {"ADV"},
    "NUM": {"NUM"},
    "NOUN": {"NOUN", "PROPN"},
    "ADP": {"ADP"},
    "PRON": {"PRON", "DET"},
    "CONJ": {"CCONJ", "SCONJ"},
    "PART": {"PART"},
    "INTJ": {"INTJ"},
}
NORMALIZE_POS = {"NOUN", "ADJ", "VERB"}

morph = pymorphy3.MorphAnalyzer()


def expected_pos(ru: str) -> str:
    """Ожидаемая часть речи перевода (по pymorphy3)."""
    words = re.findall(r"[а-яё-]+", ru.lower())
    if not words:
        return "NOUN"

    def parse(word: str):
        return morph.parse(word)[0]

    first = parse(words[0])
    last = parse(words[-1])
    if first.tag.POS in ("INFN", "VERB"):
        return "VERB"
    if last.tag.POS in ("INFN", "VERB", "PRTS"):
        return "VERB"
    if last.tag.POS in ADJ_POS:
        return "ADJ"
    if last.tag.POS in ADV_POS:
        return "ADV"
    if last.tag.POS in NUM_POS:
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
        "sep": text[dash:dash + 3],
        "sr": sr,
        "ru": ru,
        "example": example,
        "sr_tokens": re.findall(r"[a-zA-ZčćžšđČĆŽŠĐ]+", sr),
        "ru_tokens": re.findall(r"[а-яёА-ЯЁ-]+", ru),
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
            if parsed:
                entries.append(
                    {"file": path.name, "idx": idx, "raw": raw, "theme": theme, **parsed}
                )
    return files, entries


def load_srlex(path: Path, targets: set[str]) -> dict[str, list[dict]]:
    lookup: dict[str, list[dict]] = defaultdict(list)
    with gzip.open(path, "rt", encoding="utf-8") as fh:
        for line in fh:
            cols = line.rstrip("\n").split("\t")
            if len(cols) < 8:
                continue
            form = cols[0].lower()
            if form not in targets:
                continue
            lookup[form].append(
                {
                    "lemma": cols[1],
                    "upos": cols[4],
                    "feats": cols[5],
                    "freq": float(cols[6]) if cols[6] else 0.0,
                }
            )
    return lookup


def pick_lemma(analyses: list[dict], exp: str, form: str) -> str | None:
    """Лемма для ожидаемой части речи.

    Если форма уже словарная (лемма совпадает с формой) — оставляем её,
    чтобы не подменять слово омонимом. Если подходящих разборов нет — None.
    """
    matching = [a for a in analyses if a["upos"] in POS_SETS[exp]]
    if not matching:
        return None
    # Для глагола предпочитаем инфинитивные разборы: у них лемма надёжнее.
    if exp == "VERB":
        inf = [a for a in matching if "VerbForm=Inf" in a["feats"]]
        if inf:
            matching = inf + [a for a in matching if a not in inf]
    # Уже словарная форма: не трогаем (иначе «brati» → «bratiti»).
    identity = [a for a in matching if a["lemma"].lower() == form.lower()]
    if identity:
        return identity[0]["lemma"]
    scores: dict[str, float] = defaultdict(float)
    for a in matching:
        scores[a["lemma"]] += math.log10(1.0 + a["freq"]) + 1.0
    return max(scores, key=lambda x: (scores[x], x))


def russian_single(ru: str, exp: str) -> tuple[str | None, str | None]:
    """Нормальная форма однословного перевода.

    Возвращает (новая форма, причина пропуска). Если слово уже стоит в
    словарной форме, возвращает его же. Для омонимов предпочитаем разбор,
    у которого нормальная форма совпадает с самим словом.
    """
    if len(re.findall(r"[а-яёА-ЯЁ-]+", ru)) != 1:
        return None, "multi"
    word = ru.strip().lower()
    parsed = morph.parse(word)
    if exp == "VERB":
        matching = [p for p in parsed if p.tag.POS in ("INFN", "VERB")]
        if not matching:
            return None, "verb_mismatch"
    elif exp == "NOUN":
        matching = [p for p in parsed if p.tag.POS in ("NOUN", "NPRO")]
        if not matching:
            return None, "noun_mismatch"
    elif exp == "ADJ":
        matching = [p for p in parsed if p.tag.POS in ("ADJF", "ADJS")]
        if not matching:
            return None, "adj_mismatch"
    else:
        return None, "other_pos"
    identity = [p for p in matching if p.normal_form == word]
    if identity:
        return word, None
    best = max(matching, key=lambda p: (p.score, p.normal_form))
    return best.normal_form, None


def render(entry: dict, new_sr: str, new_ru: str) -> str:
    raw = entry["raw"]
    lead = raw[: entry["lead"]]
    tail = ""
    if entry["example"] is not None:
        tail = " | " + entry["example"]
    return lead + new_sr + entry["sep"] + new_ru + tail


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
    targets = {
        t.lower()
        for e in entries
        if len(e["sr_tokens"]) == 1
        for t in e["sr_tokens"]
    }
    lookup = load_srlex(args.srlex, targets)

    stats = Counter()
    changes: list[str] = []
    flagged: list[str] = []

    for e in entries:
        exp = expected_pos(e["ru"])
        new_sr, new_ru = e["sr"], e["ru"]
        sr_token = e["sr_tokens"][0] if len(e["sr_tokens"]) == 1 else None
        sr_analyses = lookup.get(sr_token.lower(), []) if sr_token else []
        note: list[str] = []

        # --- сербская сторона
        sr_ok = False
        if sr_token and exp in POS_SETS:
            lemma = pick_lemma(sr_analyses, exp, sr_token)
            if lemma is None:
                if sr_analyses:
                    have = ",".join(sorted({a["upos"] for a in sr_analyses}))
                    note.append(f"sr_pos:{have}!={exp}")
                else:
                    note.append("sr_missing")
            else:
                sr_ok = True
                if e["sr"] == e["sr"].lower():
                    lemma = lemma.lower()
                if lemma != e["sr"]:
                    new_sr = lemma
                    stats[f"sr_{exp.lower()}_changed"] += 1
        elif not sr_token:
            note.append("sr_phrase")

        # --- русская сторона (только если сербская часть опознана)
        if sr_ok:
            ru_new, why = russian_single(e["ru"], exp)
            if ru_new and ru_new != e["ru"]:
                new_ru = ru_new
                stats[f"ru_{exp.lower()}_changed"] += 1
            elif why in ("multi", "verb_mismatch", "noun_mismatch", "adj_mismatch"):
                note.append(f"ru_{why}")

        if new_sr != e["sr"] or new_ru != e["ru"]:
            changes.append(
                f'{e["file"]}:{e["idx"] + 1}  {e["sr"]} — {e["ru"]}  →  {new_sr} — {new_ru}'
            )
            e["new_sr"] = new_sr
            e["new_ru"] = new_ru
            e["new_raw"] = render(e, new_sr, new_ru)

        if note:
            flagged.append(
                f'{e["file"]}:{e["idx"] + 1}  [{", ".join(note)}]  {e["sr"]} — {e["ru"]}'
            )

    summary = [
        f'Статей: {len(entries)}',
        f'Изменений: {len(changes)}',
        f'С флагами: {len(flagged)}',
        "  " + ", ".join(f"{k}={v}" for k, v in sorted(stats.items())),
    ]
    print("\n".join(summary))

    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        report = ["\n".join(summary), "", "=== ИЗМЕНЕНИЯ ===", *changes, "", "=== ФЛАГИ ===", *flagged]
        args.report.write_text("\n".join(report) + "\n", encoding="utf-8")
        print(f"Отчёт: {args.report}")

    if not args.apply:
        print("\nСухой прогон. Для записи добавьте --apply.")
        return

    for name, lines in files.items():
        new_lines = list(lines)
        for e in entries:
            if e["file"] == name and "new_raw" in e:
                new_lines[e["idx"]] = e["new_raw"]
        (VOCAB / name).write_text("\n".join(new_lines), encoding="utf-8")
    print("\nФайлы словаря перезаписаны.")


if __name__ == "__main__":
    main()
