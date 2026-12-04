# -*- coding: utf-8 -*-
"""Оценка OCR-мусора через триграммы словарей.

Для сербского и русского строятся множества допустимых триграмм по
словарям. Слово, отсутствующее в словаре и содержащее недопустимые
триграммы, считается OCR-мусором.
"""
from __future__ import annotations

import io
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
EXTRA = ROOT / "src" / "data" / "vocab" / "еще-больше-слов.txt"
CORE = ROOT / "src" / "data" / "vocab" / "сербско-русские_пары.txt"
SR50 = ROOT / "scripts" / ".cache" / "sr_50k.txt"
RU50 = ROOT / "scripts" / ".cache" / "ru_50k.txt"
HUNSPELL = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sr-Latn.dic")
RU_WORDS = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\russian_words_utf8.txt")

SR_TOK = re.compile(r"[a-zA-ZčćžšđČĆŽŠĐ]+")
RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")
SR_VOWELS = set("aeiou")
RU_VOWELS = set("аеёиоуыэюя")


def ent(line: str):
    t = line.strip()
    if not t or t.startswith("#"):
        return None
    d = t.find(" - ")
    if d <= 0:
        return None
    return t[:d].strip(), t[d + 3 :].strip()


def load_sr_lex() -> set[str]:
    lex = set()
    for line in io.open(SR50, encoding="utf-8"):
        w = line.rsplit(" ", 1)[0].strip().lower()
        if w:
            lex.add(w)
    for line in io.open(HUNSPELL, encoding="utf-8", errors="replace").read().splitlines()[1:]:
        w = line.split("/")[0].strip().lower()
        if w:
            lex.add(w)
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if e:
            lex.update(t.lower() for t in SR_TOK.findall(e[0]))
    return lex


def load_ru_lex() -> set[str]:
    return {
        w.strip().lower()
        for w in io.open(RU_WORDS, encoding="utf-8", errors="replace")
        if w.strip()
    }


def trigrams(words):
    out = set()
    for w in words:
        for i in range(len(w) - 2):
            out.add(w[i : i + 3])
    return out


def bad_trigrams(w: str, tri: set[str]) -> list[str]:
    return [w[i : i + 3] for i in range(len(w) - 2) if w[i : i + 3] not in tri]


def main() -> None:
    sr_lex = load_sr_lex()
    ru_lex = load_ru_lex()
    sr_tri = trigrams(sr_lex)
    ru_tri = trigrams(ru_lex)
    print("sr lex", len(sr_lex), "tri", len(sr_tri))
    print("ru lex", len(ru_lex), "tri", len(ru_tri))

    lines = io.open(EXTRA, encoding="utf-8").read().splitlines()
    ents = [(i + 1,) + ent(l) for i, l in enumerate(lines) if ent(l)]

    sr_flags, ru_flags = [], []
    for ln, s, r in ents:
        toks = [t.lower() for t in SR_TOK.findall(s)]
        if toks and not any(t in sr_lex for t in toks):
            j = "".join(toks)
            bad = bad_trigrams(j, sr_tri)
            if bad and (len(bad) >= 2 or not any(c in SR_VOWELS for c in j)):
                sr_flags.append((ln, s, r, ",".join(bad[:5])))

        for w in (x.lower() for x in RU_TOK.findall(r)):
            if w in ru_lex or len(w) < 3:
                continue
            bad = bad_trigrams(w, ru_tri)
            if bad:
                ru_flags.append((ln, s, r, w, ",".join(bad[:5])))
                break

    print("sr_flags", len(sr_flags))
    print("ru_flags", len(ru_flags))

    out = ROOT / "scripts" / ".cache" / "extra_trigram.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("=== SR ===\n")
        for x in sr_flags:
            f.write("\t".join(str(v) for v in x) + "\n")
        f.write("=== RU ===\n")
        for x in ru_flags:
            f.write("\t".join(str(v) for v in x) + "\n")
    print("written", out)


if __name__ == "__main__":
    main()
