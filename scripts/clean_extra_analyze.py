# -*- coding: utf-8 -*-
"""Анализ «еще-больше-слов.txt»: поиск OCR-мусора и явных ошибок.

Строит сербский и русский лексиконы из частотных списков, ядра и
wiki-данных, затем ищет:
  * заголовки без гласных;
  * слова с 4+ согласными подряд;
  * слова, отличающиеся от известного слова на одну правку (OCR);
  * обрезанные русские переводы;
  * смысловые расхождения с wiki-словарём.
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
SH_WIKI = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sh-ru_wiki.txt")
SR_WIKI = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sr-ru_wiki.txt")

ALLOWED = set("abcdefghijklmnopqrstuvwxyzčćžšđ")
VOWELS = set("aeiou")


def ent(line: str):
    t = line.strip()
    if not t or t.startswith("#"):
        return None
    d = t.find(" - ")
    if d <= 0:
        return None
    return t[:d].strip(), t[d + 3 :].strip()


def load_freq(path: Path) -> set[str]:
    out: set[str] = set()
    for line in io.open(path, encoding="utf-8"):
        w = line.rsplit(" ", 1)[0].strip().lower()
        if w:
            out.add(w)
    return out


SR_TOK = re.compile(r"[a-zA-ZčćžšđČĆŽŠĐ]+")
RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")

CYR2LAT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e",
    "ж": "ž", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
    "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
    "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
    "џ": "dž", "ш": "š",
}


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


def add_sr_tokens(lex: set[str], text: str) -> None:
    for t in SR_TOK.findall(text.lower()):
        lex.add(t)


def add_ru_tokens(lex: set[str], text: str) -> None:
    for t in RU_TOK.findall(text.lower()):
        lex.add(t)


def build_lexicons():
    sr: set[str] = set()
    ru: set[str] = set()
    sr |= load_freq(SR50)
    ru |= load_freq(RU50)

    # ядро
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if not e:
            continue
        add_sr_tokens(sr, e[0])
        add_ru_tokens(ru, e[1])

    # wiki
    for path, do_translit in ((SH_WIKI, False), (SR_WIKI, True)):
        if not path.exists():
            print("нет файла", path)
            continue
        for line in io.open(path, encoding="utf-8"):
            parts = line.rstrip("\n").split("\t")
            if len(parts) != 2:
                continue
            s, r = parts
            if do_translit:
                s = translit(s)
            add_sr_tokens(sr, s)
            add_ru_tokens(ru, r)
    return sr, ru


def edit1_candidates(w: str):
    """Все строки на расстоянии Дамерау-Левенштейна 1 от w."""
    letters = "abcdefghijklmnopqrstuvwxyzčćžšđ"
    out = set()
    # удаление
    for i in range(len(w)):
        out.add(w[:i] + w[i + 1 :])
    # вставка
    for i in range(len(w) + 1):
        for c in letters:
            out.add(w[:i] + c + w[i:])
    # замена
    for i in range(len(w)):
        for c in letters:
            if c != w[i]:
                out.add(w[:i] + c + w[i + 1 :])
    # перестановка
    for i in range(len(w) - 1):
        out.add(w[:i] + w[i + 1] + w[i] + w[i + 2 :])
    return out


def has_cluster4(w: str) -> bool:
    return re.search(r"[bcčćdđfghjkljmnprsštvzž]{4,}", w) is not None


def main() -> None:
    lines = io.open(EXTRA, encoding="utf-8").read().splitlines()
    ents = []
    for i, line in enumerate(lines, 1):
        e = ent(line)
        if e:
            ents.append((i, e[0], e[1]))

    sr_lex, ru_lex = build_lexicons()
    print("lexicon sr", len(sr_lex), "ru", len(ru_lex))
    ru_prefixes: set[str] = set()
    for w in ru_lex:
        for n in range(5, len(w)):
            ru_prefixes.add(w[:n])

    novowel = []
    cluster4 = []
    dist1 = []
    ru_trunc = []
    for ln, s, r in ents:
        toks = [t.lower() for t in SR_TOK.findall(s)]
        if not toks:
            continue
        joined = "".join(toks)
        if not any(c in VOWELS for c in joined) and "r" not in joined:
            novowel.append((ln, s, r))
            continue
        if has_cluster4(joined):
            cluster4.append((ln, s, r))
        unknown = [t for t in toks if t not in sr_lex]
        if unknown and len(joined) >= 4:
            hit = None
            for t in unknown:
                for cand in edit1_candidates(t):
                    if cand in sr_lex:
                        hit = (t, cand)
                        break
                if hit:
                    break
            if hit:
                dist1.append((ln, s, r, hit[0], hit[1]))

        ruw = [w.lower() for w in RU_TOK.findall(r)]
        for w in ruw:
            if w in ru_lex or len(w) < 5:
                continue
            if w in ru_prefixes:
                ru_trunc.append((ln, s, r, w))
                break

    print("novowel", len(novowel))
    print("cluster4", len(cluster4))
    print("dist1", len(dist1))
    print("ru_trunc", len(ru_trunc))

    out = ROOT / "scripts" / ".cache" / "extra_flags.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("=== NOVOWEL ===\n")
        for x in novowel:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\n")
        f.write("=== CLUSTER4 ===\n")
        for x in cluster4:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\n")
        f.write("=== DIST1 ===\n")
        for x in dist1:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\t{x[3]}->{x[4]}\n")
        f.write("=== RU_TRUNC ===\n")
        for x in ru_trunc:
            f.write(f"{x[0]}\t{x[1]}\t{x[2]}\t{x[3]}\n")
    print("written", out)


if __name__ == "__main__":
    main()
