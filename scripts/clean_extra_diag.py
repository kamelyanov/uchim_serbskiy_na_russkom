# -*- coding: utf-8 -*-
"""Диагностика «еще-больше-слов.txt» по нескольким сигналам.

1. Сербский заголовок отсутствует в словаре Hunspell / частотном списке /
   wiki (с учётом простого отсечения окончаний).
2. Пара дублирует сербское слово из ядра, но с другим переводом.
3. Перевод расходится с wiki-словарём (по пересечению основ).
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
SH_WIKI = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sh-ru_wiki.txt")
SR_WIKI = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sr-ru_wiki.txt")

SR_TOK = re.compile(r"[a-zA-ZčćžšđČĆŽŠĐ]+")
RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")
CYR2LAT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e",
    "ж": "ž", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
    "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
    "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
    "џ": "dž", "ш": "š",
}


def ent(line: str):
    t = line.strip()
    if not t or t.startswith("#"):
        return None
    d = t.find(" - ")
    if d <= 0:
        return None
    return t[:d].strip(), t[d + 3 :].strip()


def translit(s: str) -> str:
    out = []
    for ch in s:
        low = ch.lower()
        if low in CYR2LAT:
            t = CYR2LAT[low]
            if ch.isupper():
                t = t[0].upper() + t[1:]
            out.append(t)
        else:
            out.append(ch)
    return "".join(out)


def load_freq(path: Path) -> set[str]:
    out = set()
    for line in io.open(path, encoding="utf-8"):
        w = line.rsplit(" ", 1)[0].strip().lower()
        if w:
            out.add(w)
    return out


def build_sr_lex() -> set[str]:
    lex = load_freq(SR50)
    words = io.open(HUNSPELL, encoding="utf-8", errors="replace").read().splitlines()
    for line in words[1:]:
        w = line.split("/")[0].strip().lower()
        if w:
            lex.add(w)
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if e:
            lex.update(t.lower() for t in SR_TOK.findall(e[0]))
    for path, do_translit in ((SH_WIKI, False), (SR_WIKI, True)):
        if not path.exists():
            continue
        for line in io.open(path, encoding="utf-8"):
            parts = line.rstrip("\n").split("\t")
            if len(parts) != 2:
                continue
            s = parts[0]
            if do_translit:
                s = translit(s)
            lex.update(t.lower() for t in SR_TOK.findall(s))
    return lex


RU_ENDINGS = sorted(
    """ыми ими ого его ому ему ыми ий ый ой ая яя ое ее ые ие ых их ом ем
    ам ям ах ях ую юю ью ья ье ьи ов ев а я о е ы и у ю ь й""".split(),
    key=len,
    reverse=True,
)


def ru_stem(w: str) -> str:
    w = re.sub(r"[^а-яё]", "", w.lower())
    for e in RU_ENDINGS:
        if len(w) - len(e) >= 3 and w.endswith(e):
            return w[: -len(e)]
    return w


def ru_keys(s: str) -> list[str]:
    s = re.sub(r"\([^)]*\)", "", s).lower()
    return [ru_stem(w) for w in RU_TOK.findall(s) if len(w) > 2]


def overlap(a, b) -> bool:
    for x in a:
        for y in b:
            if x == y:
                return True
            if len(x) >= 4 and len(y) >= 4 and (x.startswith(y[:4]) or y.startswith(x[:4])):
                return True
    return False


def known_sr(word: str, lex: set[str]) -> bool:
    w = word.lower()
    if w in lex:
        return True
    if len(w) >= 5:
        for cut in (1, 2, 3):
            stem = w[:-cut]
            if len(stem) >= 4 and any(x.startswith(stem) for x in lex):
                return True
    return False


def main() -> None:
    sr_lex = build_sr_lex()
    print("sr lexicon", len(sr_lex))

    # ядро
    core: dict[str, list[str]] = {}
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if e:
            core.setdefault(e[0].lower(), []).append(e[1])

    # wiki
    wiki: dict[str, set[str]] = {}
    for path, do_translit in ((SH_WIKI, False), (SR_WIKI, True)):
        if not path.exists():
            continue
        for line in io.open(path, encoding="utf-8"):
            parts = line.rstrip("\n").split("\t")
            if len(parts) != 2:
                continue
            s = parts[0]
            if do_translit:
                s = translit(s)
            k = re.sub(r"\s+", " ", s.strip().lower())
            if k:
                wiki.setdefault(k, set()).add(parts[1].strip())

    lines = io.open(EXTRA, encoding="utf-8").read().splitlines()
    ents = []
    for i, line in enumerate(lines, 1):
        e = ent(line)
        if e:
            ents.append((i, e[0], e[1]))

    unknown = []
    core_conflict = []
    wiki_mismatch = []
    checked_wiki = 0
    for ln, s, r in ents:
        toks = [t.lower() for t in SR_TOK.findall(s)]
        if toks and not any(known_sr(t, sr_lex) for t in toks):
            unknown.append((ln, s, r))

        sk = re.sub(r"\s+", " ", s.strip().lower())
        if sk in core:
            core_ru = core[sk]
            rk = ru_keys(r)
            ck = set()
            for x in core_ru:
                ck.update(ru_keys(x))
            if rk and ck and not overlap(rk, ck):
                core_conflict.append((ln, s, r, " || ".join(core_ru)))

        if sk in wiki:
            checked_wiki += 1
            rk = ru_keys(r)
            wk = set()
            for x in wiki[sk]:
                wk.update(ru_keys(x))
            if rk and wk and not overlap(rk, wk):
                wiki_mismatch.append((ln, s, r, " || ".join(sorted(wiki[sk]))[:100]))

    print("unknown", len(unknown))
    print("core_conflict", len(core_conflict))
    print("wiki_checked", checked_wiki, "wiki_mismatch", len(wiki_mismatch))

    out = ROOT / "scripts" / ".cache" / "extra_diag.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("=== UNKNOWN ===\n")
        for x in unknown:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\n")
        f.write("=== CORE_CONFLICT ===\n")
        for x in core_conflict:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\t{x[3]}\n")
        f.write("=== WIKI_MISMATCH ===\n")
        for x in wiki_mismatch:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\t{x[3]}\n")
    print("written", out)


if __name__ == "__main__":
    main()
