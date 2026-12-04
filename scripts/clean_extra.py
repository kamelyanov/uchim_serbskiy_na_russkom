# -*- coding: utf-8 -*-
"""Чистка «еще-больше-слов.txt» от явного OCR-мусора и явно неверных пар.

По умолчанию только показывает план. С --apply перезаписывает файл.

Сербская часть проверяется по вариантам (через «/»). Вариант плохой, если:
  * в нём нет гласных (и нет слогообразующего «r»);
  * в нём две и более недопустимых триграммы (по словарю Hunspell).

Если часть вариантов плохая, заголовок переписывается только хорошими.
Если плохи все варианты — строка удаляется.

Русская часть удаляется, если в переводе есть слово, которого нет ни в
частотном списке, ни в словаре pymorphy3, и при этом оно:
  * содержит недопустимые триграммы;
  * является обрезанным префиксом известного слова;
  * склеено из двух известных слов;
  * отличается на одну правку от частотного слова.

Если сербское слово уже есть в ядре с другим переводом, перевод заменяется
на ядровый.
"""
from __future__ import annotations

import io
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

import pymorphy3

ROOT = Path(__file__).resolve().parent.parent
EXTRA = ROOT / "src" / "data" / "vocab" / "еще-больше-слов.txt"
CORE = ROOT / "src" / "data" / "vocab" / "сербско-русские_пары.txt"
SR50 = ROOT / "scripts" / ".cache" / "sr_50k.txt"
RU50 = ROOT / "scripts" / ".cache" / "ru_50k.txt"
HUNSPELL = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\sr-Latn.dic")
RU_WORDS = Path(r"C:\Users\Roman Emelianov\AppData\Local\Temp\opencode\russian_words_utf8.txt")

SR_TOK = re.compile(r"[a-zA-ZčćžšđČĆŽŠĐ]+")
RU_TOK = re.compile(r"[а-яёА-ЯЁ]+")
RU_LETTERS = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
SR_VOWELS = set("aeiou")
RU_VOWELS = set("аеёиоуыэюя")

# Слова, которых нет в словарях, но которые являются нормативными.
RU_ALLOW = {
    "вломить",
    "локончик",
    "оплодотворитель",
    "хаски",
    "каурма",
    "бумер",
    "травоведение",
    "судоплавание",
    "восхвалитель",
    "полуобещание",
    "спасовдан",
    "камгарн",
    "оладка",
    "примёсок",
    "осёдлость",
}

# Слова, для которых перевод в ядре спорный: не перезаписываем хороший
# перевод из дополнительного сборника.
CORE_DUP_SKIP = {"jorgan"}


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


def sr_variant_ok(v: str, sr_lex: set[str], sr_tri: set[str]) -> bool:
    toks = [t.lower() for t in SR_TOK.findall(v)]
    if not toks:
        return False
    for t in toks:
        if t in sr_lex:
            continue
        if not any(c in SR_VOWELS for c in t) and "r" not in t:
            return False
        if len(bad_tri(t, sr_tri)) >= 2:
            return False
    return True


def main() -> None:
    apply = "--apply" in sys.argv
    sr_lex = load_sr_lex()
    ru_lex = load_ru_lex()
    morph = pymorphy3.MorphAnalyzer()
    sr50 = {
        l.rsplit(" ", 1)[0].strip().lower()
        for l in io.open(SR50, encoding="utf-8")
        if l.strip()
    }
    ru50 = {
        l.rsplit(" ", 1)[0].strip().lower()
        for l in io.open(RU50, encoding="utf-8")
        if l.strip()
    }
    sr_tri = trigrams(sr_lex)
    ru_tri = trigrams(ru_lex | ru50)
    ru_known = ru_lex | ru50
    ru_prefixes: set[str] = set()
    for w in ru_known:
        for n in range(4, len(w)):
            ru_prefixes.add(w[:n])
    print("sr lex", len(sr_lex), "ru lex", len(ru_lex))

    core: dict[str, str] = {}
    for line in io.open(CORE, encoding="utf-8"):
        e = ent(line)
        if e:
            core[e[0].lower()] = e[1]

    def ru_problem(r: str):
        toks = [t.lower() for t in RU_TOK.findall(r)]
        for t in toks:
            if len(t) < 2:
                continue
            if t in ru_known or t in RU_ALLOW or morph.word_is_known(t):
                continue
            if bad_tri(t, ru_tri):
                return f"ru:trigram:{t}"
            if t in ru_prefixes:
                return f"ru:trunc:{t}"
            sp = split2(t, ru_known, 4)
            if sp and len(t) >= 12 and sp[0][-1] in RU_VOWELS:
                return f"ru:split:{t}"
            for cand in edit1(t):
                if cand in ru50:
                    return f"ru:edit1:{t}->{cand}"
        return None

    lines = io.open(EXTRA, encoding="utf-8").read().splitlines()
    actions = []
    for i, line in enumerate(lines):
        e = ent(line)
        if not e:
            continue
        s, r = e
        kind = None
        reason = ""
        new_s = s

        variants = [v.strip() for v in s.split("/") if v.strip()]
        if not variants:
            kind, reason = "remove", "sr:empty"
        else:
            good = [v for v in variants if sr_variant_ok(v, sr_lex, sr_tri)]
            if not good:
                kind, reason = "remove", "sr:all_bad"
            elif len(good) < len(variants):
                kind, reason = "rewrite_sr", "sr:bad_variant"
                new_s = " / ".join(good)

        if kind is None:
            rp = ru_problem(r)
            if rp:
                kind, reason = "remove", rp

        if kind is None and s.strip().lower() in core and s.strip().lower() not in CORE_DUP_SKIP:
            core_ru = core[s.strip().lower()]
            if r.strip().lower() != core_ru.strip().lower():
                kind, reason = "core_dup", "core_dup"
                new_s = core_ru

        if kind:
            actions.append((i + 1, s, r, kind, reason, new_s))

    print("actions", len(actions))
    by: dict[str, int] = {}
    for a in actions:
        key = a[4].split(":")[0]
        by[key] = by.get(key, 0) + 1
    for k, v in sorted(by.items(), key=lambda x: -x[1]):
        print(" ", k, v)

    out = ROOT / "scripts" / ".cache" / "extra_final_actions.txt"
    with io.open(out, "w", encoding="utf-8", newline="\n") as f:
        for a in actions:
            f.write("\t".join(str(v) for v in a) + "\n")
    print("written", out)

    if apply:
        remove = {a[0] for a in actions if a[3] == "remove"}
        rewrite = {a[0]: a[5] for a in actions if a[3] == "rewrite_sr"}
        replace = {a[0]: a[5] for a in actions if a[3] == "core_dup"}
        result = []
        for i, line in enumerate(lines, 1):
            if i in remove:
                continue
            if i in rewrite:
                e = ent(line)
                if e:
                    line = f"{rewrite[i]} - {e[1]}"
            if i in replace:
                e = ent(line)
                if e:
                    line = f"{e[0]} - {replace[i]}"
            result.append(line)
        text = "\n".join(result).rstrip() + "\n"
        io.open(EXTRA, "w", encoding="utf-8", newline="\n").write(text)
        print(
            "removed",
            len(remove),
            "rewritten",
            len(rewrite),
            "replaced",
            len(replace),
            "left",
            len(result),
        )


if __name__ == "__main__":
    main()
