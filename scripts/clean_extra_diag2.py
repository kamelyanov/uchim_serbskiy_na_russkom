# -*- coding: utf-8 -*-
"""Диагностика русской части extra: какие сигналы срабатывают."""
from __future__ import annotations

import io
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
import pymorphy3

ROOT = Path(__file__).resolve().parent.parent
EXTRA = ROOT / "src" / "data" / "vocab" / "еще-больше-слов.txt"
RU50 = ROOT / "scripts" / ".cache" / "ru_50k.txt"
RU_WORDS = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\russian_words_utf8.txt")

RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")
RU_LETTERS = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
RU_VOWELS = set("аеёиоуыэюя")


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


def edit1(w: str) -> set[str]:
    out = set()
    for i in range(len(w)):
        out.add(w[:i] + w[i + 1 :])
    for i in range(len(w) + 1):
        for c in RU_LETTERS:
            out.add(w[:i] + c + w[i:])
    for i in range(len(w)):
        for c in RU_LETTERS:
            if c != w[i]:
                out.add(w[:i] + c + w[i + 1 :])
    for i in range(len(w) - 1):
        out.add(w[:i] + w[i + 1] + w[i] + w[i + 2 :])
    return out


def split2(w: str, lex: set[str], min_len: int):
    for i in range(min_len, len(w) - min_len + 1):
        if w[:i] in lex and w[i:] in lex:
            return w[:i], w[i:]
    return None


def main() -> None:
    m = pymorphy3.MorphAnalyzer()
    ru_lex = {
        w.strip().lower()
        for w in io.open(RU_WORDS, encoding="utf-8", errors="replace")
        if w.strip()
    }
    ru50 = {
        l.rsplit(" ", 1)[0].strip().lower()
        for l in io.open(RU50, encoding="utf-8")
        if l.strip()
    }
    tri = trigrams(ru_lex | ru50)
    # префиксы известных слов
    known = ru_lex | ru50
    prefixes: set[str] = set()
    for w in known:
        for n in range(4, len(w)):
            prefixes.add(w[:n])

    lines = io.open(EXTRA, encoding="utf-8").read().splitlines()
    rows = []
    for i, line in enumerate(lines):
        e = ent(line)
        if not e:
            continue
        s, r = e
        toks = [t.lower() for t in RU_TOK.findall(r)]
        if not toks:
            continue
        unknown = [t for t in toks if t not in known and not m.word_is_known(t)]
        if not unknown:
            continue
        signals = []
        for t in unknown:
            if bad_tri(t, tri):
                signals.append(f"tri:{t}")
            if t in prefixes:
                signals.append(f"pre:{t}")
            if len(t) >= 5 and t not in ru50:
                for cand in edit1(t):
                    if cand in ru50:
                        signals.append(f"e1:{t}->{cand}")
                        break
            sp = split2(t, known, 4)
            if sp and len(t) >= 12 and sp[0][-1] in RU_VOWELS:
                signals.append(f"split:{t}")
        rows.append((i + 1, s, r, ",".join(unknown), " | ".join(signals)))

    out = ROOT / "scripts" / ".cache" / "ru_signals.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        for row in rows:
            f.write("\t".join(str(v) for v in row) + "\n")
    print("rows", len(rows))
    from collections import Counter

    c = Counter()
    for row in rows:
        for sig in row[4].split(" | "):
            if sig:
                c[sig.split(":")[0]] += 1
    print(c)


if __name__ == "__main__":
    main()
