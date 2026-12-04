# -*- coding: utf-8 -*-
"""План чистки «еще-больше-слов.txt».

Категории:
  BAD_SR   — сербский заголовок похож на OCR-мусор;
  BAD_RU   — в переводе есть слово вне русского словаря (обрезка/мусор);
  CORE_DUP — слово уже есть в ядре с другим переводом;
  NOVOWEL  — заголовок без гласных.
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
HUNSPELL = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sr-Latn.dic")
RU_WORDS = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\russian_words_utf8.txt")

SR_TOK = re.compile(r"[a-zA-ZčćžšđČĆŽŠĐ]+")
RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")
VOWELS = set("aeiou")
CONF = {
    "b": "aeiou", "j": "i", "n": "i", "r": "i", "p": "i", "f": "u",
    "c": "s", "l": "i", "d": "i", "t": "i", "m": "i", "v": "i",
}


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


def has_cluster4(w: str) -> bool:
    return re.search(r"[bcčćdđfghjkljmnprsštvzž]{4,}", w) is not None


def corrections(w: str, lex: set[str]) -> list[str]:
    out = set()
    letters = "abcdefghijklmnopqrstuvwxyzčćžšđ"
    # замена на путающие буквы
    for i, ch in enumerate(w):
        for c in CONF.get(ch, ""):
            cand = w[:i] + c + w[i + 1 :]
            if cand in lex:
                out.add(cand)
    # вставка/удаление/перестановка
    for i in range(len(w)):
        if w[:i] + w[i + 1 :] in lex:
            out.add(w[:i] + w[i + 1 :])
        if i + 1 < len(w) and w[:i] + w[i + 1] + w[i] + w[i + 2 :] in lex:
            out.add(w[:i] + w[i + 1] + w[i] + w[i + 2 :])
    for i in range(len(w) + 1):
        for c in letters:
            cand = w[:i] + c + w[i:]
            if cand in lex:
                out.add(cand)
    return sorted(out)


def main() -> None:
    sr_lex = load_sr_lex()
    ru_lex = load_ru_lex()
    print("sr lex", len(sr_lex), "ru lex", len(ru_lex))

    core: dict[str, str] = {}
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if e:
            core[e[0].lower()] = e[1]

    lines = io.open(EXTRA, encoding="utf-8").read().splitlines()
    ents = [(i + 1,) + ent(l) for i, l in enumerate(lines) if ent(l)]

    bad_sr, bad_ru, core_dup, novowel = [], [], [], []
    for ln, s, r in ents:
        toks = [t.lower() for t in SR_TOK.findall(s)]
        if not toks:
            continue
        j = "".join(toks)
        if not any(c in VOWELS for c in j) and "r" not in j:
            novowel.append((ln, s, r))
            continue
        if not any(known_sr(t, sr_lex) for t in toks):
            cands = []
            for t in toks:
                cands.extend(corrections(t, sr_lex))
            if cands:
                bad_sr.append((ln, s, r, ",".join(cands[:4])))
            elif has_cluster4(j):
                bad_sr.append((ln, s, r, "cluster"))

        ruw = [w.lower() for w in RU_TOK.findall(r)]
        missing = [w for w in ruw if len(w) >= 2 and w not in ru_lex]
        if missing:
            bad_ru.append((ln, s, r, ",".join(missing[:4])))

        if s.strip().lower() in core:
            core_dup.append((ln, s, r, core[s.strip().lower()]))

    print("novowel", len(novowel))
    print("bad_sr", len(bad_sr))
    print("bad_ru", len(bad_ru))
    print("core_dup", len(core_dup))

    out = ROOT / "scripts" / ".cache" / "extra_plan.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        for name, rows in (
            ("NOVOWEL", novowel),
            ("BAD_SR", bad_sr),
            ("BAD_RU", bad_ru),
            ("CORE_DUP", core_dup),
        ):
            f.write(f"=== {name} ===\n")
            for x in rows:
                f.write("\t".join(str(v) for v in x) + "\n")
    print("written", out)


if __name__ == "__main__":
    main()
