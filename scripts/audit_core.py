# -*- coding: utf-8 -*-
"""Проверка ядра: неизвестные слова, OCR-триграммы, расхождения с wiki."""
from __future__ import annotations

import io
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
import pymorphy3

ROOT = Path(__file__).resolve().parent.parent
CORE = ROOT / "src" / "data" / "vocab" / "сербско-русские_пары.txt"
SR50 = ROOT / "scripts" / ".cache" / "sr_50k.txt"
RU50 = ROOT / "scripts" / ".cache" / "ru_50k.txt"
HUNSPELL = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sr-Latn.dic")
RU_WORDS = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\russian_words_utf8.txt")

SR_TOK = re.compile(r"[a-zA-ZčćžšđČĆŽŠĐ]+")
RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")


def ent(line: str):
    t = line.strip()
    if not t or t.startswith("#"):
        return None
    d = t.find(" - ")
    if d <= 0:
        return None
    return t[:d].strip(), t[d + 3 :].strip()


def trigrams(words) -> set[str]:
    out = set()
    for w in words:
        for i in range(len(w) - 2):
            out.add(w[i : i + 3])
    return out


def bad_tri(w: str, tri: set[str]) -> list[str]:
    return [w[i : i + 3] for i in range(len(w) - 2) if w[i : i + 3] not in tri]


def main() -> None:
    morph = pymorphy3.MorphAnalyzer()
    sr_lex = set()
    for line in io.open(SR50, encoding="utf-8"):
        w = line.rsplit(" ", 1)[0].strip().lower()
        if w:
            sr_lex.add(w)
    for line in io.open(HUNSPELL, encoding="utf-8", errors="replace").read().splitlines()[1:]:
        w = line.split("/")[0].strip().lower()
        if w:
            sr_lex.add(w)
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if e:
            sr_lex.update(t.lower() for t in SR_TOK.findall(e[0]))
    ru_lex = {
        w.strip().lower()
        for w in io.open(RU_WORDS, encoding="utf-8", errors="replace")
        if w.strip()
    }
    sr_tri = trigrams(sr_lex)
    ru_tri = trigrams(ru_lex)

    lines = io.open(CORE, encoding="utf-8").read().splitlines()
    unknown_sr, unknown_ru, sr_tri_bad, ru_tri_bad = [], [], [], []
    for i, line in enumerate(lines, 1):
        e = ent(line)
        if not e:
            continue
        s, r = e
        stoks = [t.lower() for t in SR_TOK.findall(s)]
        rtoks = [t.lower() for t in RU_TOK.findall(r)]
        if stoks and not any(t in sr_lex for t in stoks):
            unknown_sr.append((i, s, r))
        if rtoks and not any(
            t in ru_lex or morph.word_is_known(t) for t in rtoks
        ):
            unknown_ru.append((i, s, r))
        for t in stoks:
            if t not in sr_lex and len(bad_tri(t, sr_tri)) >= 2:
                sr_tri_bad.append((i, s, r, t))
                break
        for t in rtoks:
            if t not in ru_lex and not morph.word_is_known(t) and bad_tri(t, ru_tri):
                ru_tri_bad.append((i, s, r, t))
                break

    print("unknown_sr", len(unknown_sr))
    print("unknown_ru", len(unknown_ru))
    print("sr_tri_bad", len(sr_tri_bad))
    print("ru_tri_bad", len(ru_tri_bad))

    out = ROOT / "scripts" / ".cache" / "core_audit.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        for name, rows in (
            ("UNKNOWN_SR", unknown_sr),
            ("UNKNOWN_RU", unknown_ru),
            ("SR_TRI", sr_tri_bad),
            ("RU_TRI", ru_tri_bad),
        ):
            f.write(f"=== {name} ===\n")
            for x in rows:
                f.write("\t".join(str(v) for v in x) + "\n")
    print("written", out)


if __name__ == "__main__":
    main()
