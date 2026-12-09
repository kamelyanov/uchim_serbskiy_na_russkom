# -*- coding: utf-8 -*-
"""Аудит словаря: словарные формы, части речи и смысловое соответствие.

Смысловое соответствие проверяется round-trip переводом Google Translate:
  * sr -> ru сравниваем с русским переводом статьи;
  * ru -> sr сравниваем с сербской статьёй.
Если оба направления не совпали — пара почти наверняка ошибочна.

Переводы кэшируются в scripts/.cache/gt_cache.json (папка в .gitignore),
поэтому повторные запуски не дёргают сеть.

Запуск:
  py -3 scripts/audit_dictionary.py --file core
  py -3 scripts/audit_dictionary.py --file all
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from difflib import SequenceMatcher
from pathlib import Path

import pymorphy3

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
VOCAB = ROOT / "src" / "data" / "vocab"
CACHE = ROOT / "scripts" / ".cache" / "gt_cache.json"
SRLEX = ROOT / "scripts" / ".cache" / "srLex_v1.3.gz"
DEFAULT_SRLEX = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\srLex_v1.3.gz")

morph = pymorphy3.MorphAnalyzer()

STOP_POS = {"PREP", "CONJ", "PRCL", "INTJ", "NPRO", "NUMR"}
VERB_POS = {"VERB", "INFN", "PRTF", "PRTS", "GRND"}
ADJ_POS = {"ADJF", "ADJS", "COMP"}
CONTENT_POS = {"NOUN", "ADJF", "ADJS", "VERB", "INFN", "PRTF", "PRTS", "GRND", "ADVB", "NUMR"}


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
        ru, example = rest, None
    else:
        ru, example = rest[:pipe].strip(), rest[pipe + 3:].strip()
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


def load_entries(which: str) -> tuple[dict[str, list[str]], list[dict]]:
    files: dict[str, list[str]] = {}
    entries: list[dict] = []
    for path in sorted(VOCAB.glob("*.txt")):
        if path.name == "00-primer.txt":
            continue
        if which == "core" and "сербско" not in path.name:
            continue
        if which == "extra" and "еще" not in path.name:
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
                entries.append({"file": path.name, "idx": idx, "raw": raw, "theme": theme, **parsed})
    return files, entries


def load_gt_cache() -> dict:
    if CACHE.exists():
        try:
            return json.loads(CACHE.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            pass
    return {"sr_ru": {}, "ru_sr": {}}


def save_gt_cache(cache: dict) -> None:
    CACHE.parent.mkdir(parents=True, exist_ok=True)
    CACHE.write_text(json.dumps(cache, ensure_ascii=False, indent=0), encoding="utf-8")


def _gt_one(text: str, sl: str, tl: str) -> str | None:
    url = (
        "https://translate.googleapis.com/translate_a/single?client=gtx"
        f"&sl={sl}&tl={tl}&dt=t&q=" + urllib.parse.quote(text)
    )
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=20) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            return "".join(seg[0] for seg in data[0] if seg and seg[0])
        except Exception:
            time.sleep(1.0 + attempt)
    return None


def gt_batch(texts: list[str], sl: str, tl: str, store: dict) -> None:
    todo = [t for t in dict.fromkeys(texts) if t and t not in store]
    if not todo:
        return
    size = 40
    for start in range(0, len(todo), size):
        chunk = todo[start:start + size]
        q = "\n".join(chunk)
        url = (
            "https://translate.googleapis.com/translate_a/single?client=gtx"
            f"&sl={sl}&tl={tl}&dt=t&q=" + urllib.parse.quote(q)
        )
        ok = False
        for attempt in range(3):
            try:
                with urllib.request.urlopen(url, timeout=30) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                joined = "".join(seg[0] for seg in data[0] if seg and seg[0])
                lines = joined.split("\n")
                if len(lines) == len(chunk):
                    for src, dst in zip(chunk, lines):
                        store[src] = dst.strip()
                    ok = True
                    break
            except Exception:
                pass
            time.sleep(1.5 + attempt)
        if not ok:
            for src in chunk:
                dst = _gt_one(src, sl, tl)
                if dst is not None:
                    store[src] = dst.strip()
                time.sleep(0.15)
        time.sleep(0.12)
        done = min(start + size, len(todo))
        print(f"  {sl}->{tl}: {done}/{len(todo)}", end="\r", flush=True)
    print(" " * 40, end="\r")


def ru_lemmas(text: str) -> tuple[list[str], str]:
    """Леммы содержательных слов русского текста."""
    words = re.findall(r"[а-яё-]+", text.lower().replace("ё", "е"))
    lemmas = []
    for word in words:
        parsed = morph.parse(word)
        best = max(parsed, key=lambda p: p.score)
        if best.tag.POS in STOP_POS:
            continue
        lemmas.append(best.normal_form)
    if not lemmas:
        lemmas = [w for w in words if len(w) > 1]
    return lemmas, " ".join(lemmas)


def ru_pos(text: str) -> str:
    words = re.findall(r"[а-яё-]+", text.lower().replace("ё", "е"))
    if not words:
        return ""
    parsed = [max(morph.parse(w), key=lambda p: p.score) for w in words]
    if any(p.tag.POS in ("INFN", "VERB") for p in parsed):
        return "VERB"
    if any(p.tag.POS in ("PRTF", "PRTS", "GRND") for p in parsed):
        return "VERB"
    last = parsed[-1]
    if last.tag.POS in ADJ_POS:
        return "ADJ"
    if last.tag.POS == "NOUN":
        return "NOUN"
    if last.tag.POS == "ADVB":
        return "ADV"
    if last.tag.POS == "NUMR":
        return "NUM"
    return str(last.tag.POS or "")


def sr_cyr_to_lat(text: str) -> str:
    """Сербская кириллица -> латиница (Google часто отвечает кириллицей)."""
    table = {
        "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e",
        "ж": "ž", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
        "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
        "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
        "џ": "dž", "ш": "š",
    }
    out = []
    for ch in text:
        low = ch.lower()
        if low in table:
            lat = table[low]
            out.append(lat.capitalize() if ch.isupper() else lat)
        else:
            out.append(ch)
    return "".join(out)


def sr_similar(a: str, b: str) -> float:
    """Похожесть сербских словоформ (0..1)."""
    def clean(s: str) -> str:
        return re.sub(r"[^a-zčćžšđ]", "", s.lower())

    a, b = clean(a), clean(b)
    if not a or not b:
        return 0.0
    if a == b:
        return 1.0
    # общий корень: сравниваем префиксы
    prefix = 0
    for x, y in zip(a, b):
        if x != y:
            break
        prefix += 1
    ratio = SequenceMatcher(None, a, b).ratio()
    if prefix >= 4:
        ratio = max(ratio, 0.75)
    if min(len(a), len(b)) <= 3 and a[0] == b[0]:
        ratio = max(ratio, 0.7)
    return ratio


def match_score(src: str, translated: str, lemmatize) -> float:
    """Максимальная похожесть исходной и обратно переведённой статьи."""
    src_parts = [p for p in re.split(r"[\s,;/()]+", src.strip()) if p]
    dst_parts = [p for p in re.split(r"[\s,;/()]+", translated.strip()) if p]
    if not src_parts or not dst_parts:
        return 0.0
    src_l, dst_l = lemmatize(src), lemmatize(translated)
    if src_l and dst_l:
        inter = set(src_l[0]) & set(dst_l[0])
        if inter:
            return 1.0
        ratio = SequenceMatcher(None, src_l[1], dst_l[1]).ratio()
        if ratio >= 0.65:
            return ratio
    return max(sr_similar(a, b) for a in src_parts for b in dst_parts)


def sr_match_score(sr: str, gt_sr: str) -> float:
    return match_score(sr, sr_cyr_to_lat(gt_sr), lambda s: ([], s.lower()))


def ru_match_score(ru: str, gt_ru: str) -> float:
    return match_score(ru, gt_ru, ru_lemmas)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--file", choices=("core", "extra", "all"), default="core")
    ap.add_argument("--report", type=Path, default=None)
    ap.add_argument("--offline", action="store_true", help="не обращаться к сети, только кэш")
    args = ap.parse_args()

    files, entries = load_entries(args.file)
    cache = load_gt_cache()
    print(f"Статей: {len(entries)}")
    if not args.offline:
        print("Перевод сербского на русский...")
        gt_batch([e["sr"] for e in entries], "sr", "ru", cache["sr_ru"])
        save_gt_cache(cache)
        print("Перевод русского на сербский...")
        gt_batch([e["ru"] for e in entries], "ru", "sr", cache["ru_sr"])
        save_gt_cache(cache)

    # srLex для частей речи
    targets = {
        t.lower() for e in entries for t in e["sr_tokens"]
    }
    srlex: dict[str, list[dict]] = defaultdict(list)
    src = SRLEX if SRLEX.exists() else DEFAULT_SRLEX
    if src.exists():
        with gzip.open(src, "rt", encoding="utf-8") as fh:
            for line in fh:
                cols = line.rstrip("\n").split("\t")
                if len(cols) < 8:
                    continue
                form = cols[0].lower()
                if form not in targets:
                    continue
                srlex[form].append(
                    {
                        "lemma": cols[1],
                        "upos": cols[4],
                        "feats": cols[5],
                        "freq": float(cols[6] or 0),
                    }
                )

    issues = defaultdict(list)
    stats = Counter()
    POS_MAP = {"NOUN": "NOUN", "PROPN": "NOUN", "ADJ": "ADJ", "VERB": "VERB", "AUX": "VERB",
               "ADV": "ADV", "NUM": "NUM"}

    for e in entries:
        sr, ru = e["sr"], e["ru"]
        base = {"file": e["file"], "line": e["idx"] + 1, "theme": e["theme"], "sr": sr, "ru": ru}
        toks = e["sr_tokens"]
        analyses = [a for t in toks for a in srlex.get(t.lower(), [])]
        # доминирующая часть речи сербской статьи
        pos_weight = Counter()
        for a in analyses:
            mapped = POS_MAP.get(a["upos"])
            if mapped:
                pos_weight[mapped] += a["freq"] + 1
        sr_pos = pos_weight.most_common(1)[0][0] if pos_weight else ""

        # 1. сербский глагол не в инфинитиве
        if len(toks) == 1:
            tok = toks[0]
            verbs = [a for a in analyses if a["upos"] in ("VERB", "AUX")]
            if verbs and not any("VerbForm=Inf" in a["feats"] for a in verbs):
                if any("Mood=Imp" in a["feats"] for a in verbs):
                    stats["sr_imperative"] += 1
                elif re.fullmatch(r"[a-zA-ZčćžšđČĆŽŠĐ]+", sr):
                    base["lemmas"] = sorted({a["lemma"] for a in verbs})
                    issues["sr_verb_not_inf"].append(base)
                    stats["sr_verb_not_inf"] += 1

        # 2. русский глагол не в инфинитиве
        if len(e["ru_tokens"]) == 1:
            word = e["ru_tokens"][0].lower().replace("ё", "е")
            parsed = morph.parse(word)
            if any(p.tag.POS == "VERB" and p.score >= 0.3 for p in parsed):
                base["norm"] = sorted({p.normal_form for p in parsed if p.tag.POS in ("VERB", "INFN")})
                issues["ru_verb_not_inf"].append(base)
                stats["ru_verb_not_inf"] += 1

        # 3. части речи не совпадают
        rpos = ru_pos(ru)
        if sr_pos and rpos and sr_pos != rpos:
            # ADJ+NOUN часто эллипсис («crni — лук»), всё равно показываем
            base["sr_pos"], base["ru_pos"] = sr_pos, rpos
            issues["pos_mismatch"].append(base)
            stats["pos_mismatch"] += 1

        # 4. round-trip смысла
        gt_ru = cache["sr_ru"].get(sr)
        gt_sr = cache["ru_sr"].get(ru)
        if gt_ru:
            score = ru_match_score(ru, gt_ru)
            base["gt_ru"] = gt_ru
            base["ru_score"] = round(score, 2)
            if score < 0.45:
                issues["ru_meaning"].append(base)
                stats["ru_meaning"] += 1
        if gt_sr:
            score = sr_match_score(sr, gt_sr)
            base["gt_sr"] = gt_sr
            base["sr_score"] = round(score, 2)
            if score < 0.45:
                issues["sr_meaning"].append(base)
                stats["sr_meaning"] += 1
        if gt_ru and gt_sr:
            r1 = ru_match_score(ru, gt_ru)
            r2 = sr_match_score(sr, gt_sr)
            if r1 < 0.45 and r2 < 0.45:
                base["gt_ru"], base["gt_sr"] = gt_ru, gt_sr
                base["ru_score"], base["sr_score"] = round(r1, 2), round(r2, 2)
                issues["both_meaning"].append(base)
                stats["both_meaning"] += 1

    summary = [f"Статей: {len(entries)}", ""]
    for kind in ("sr_verb_not_inf", "ru_verb_not_inf", "pos_mismatch", "both_meaning", "ru_meaning", "sr_meaning"):
        summary.append(f"{kind}: {len(issues[kind])}")
    print("\n".join(summary))

    report = args.report or (ROOT / "scripts" / ".cache" / f"audit_{args.file}.txt")
    lines = summary + [""]
    for kind in ("sr_verb_not_inf", "ru_verb_not_inf", "pos_mismatch", "both_meaning", "ru_meaning", "sr_meaning"):
        lines.append(f"=== {kind} ({len(issues[kind])}) ===")
        for i in issues[kind]:
            extra = ""
            if kind == "sr_verb_not_inf":
                extra = f"  -> {', '.join(i['lemmas'])}"
            elif kind == "ru_verb_not_inf":
                extra = f"  -> {', '.join(i['norm'])}"
            elif kind == "pos_mismatch":
                extra = f"  [{i['sr_pos']} vs {i['ru_pos']}]"
            elif kind in ("ru_meaning", "both_meaning"):
                extra = f"  [gt ru: {i['gt_ru']} | {i['ru_score']}]"
            elif kind in ("sr_meaning", "both_meaning"):
                extra = f"  [gt sr: {i['gt_sr']} | {i['sr_score']}]"
            lines.append(f"{i['file']}:{i['line']}  {i['sr']} — {i['ru']}{extra}")
        lines.append("")
    report.parent.mkdir(parents=True, exist_ok=True)
    report.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Отчёт: {report}")


if __name__ == "__main__":
    main()
