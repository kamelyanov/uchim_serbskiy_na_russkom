// Привязка уроков к темам грамматики (src/data/grammar.ts).
// По умолчанию — тема, соответствующая уровню модуля; OVERRIDES — точечные
// привязки по смыслу урока. Используется кнопкой «Грамматика» в уроке.

const DEFAULT_BY_SECTION: Record<string, string> = {
  s0: 'grafika-fonetika',
  s1: 'glagoli-prezent',
  s2: 'glagoli-prezent',
  s3: 'glagoli-perfekat',
  s4: 'glagoli-kondicional',
  s5: 'slozene-recenice',
  s6: 'tvorba-reci',
  s7: 'veznici-recce-uzvici',
  s8: 'slozene-recenice',
};

const OVERRIDES: Record<string, string> = {
  // Модуль 2 (A1, скелет) — темы biti/имения по умолчанию, точечные привязки:
  s1u1l6: 'imenice-rod-broj', // Род по окончанию
  s1u1l7: 'zamenice-prisvojne-pokazne', // ovaj/taj/onaj
  s1u1l8: 'glagoli-povratni', // se-глаголы
  s1u1l9: 'predlozi', // u/na + Lok/Akz

  // Модуль 3 (A1→A2, презент и падежи)
  s2u1l5: 'glagoli-modalni', // da + prezent
  s2u1l6: 'glagoli-prezent', // li
  s2u1l7: 'zamenice-upitne', // ništa/nikad
  s2u1l9: 'glagoli-povratni', // возвратные
  s2u1l11: 'imenice-rod-broj', // nominativ
  s2u1l12: 'predlozi', // genitiv iz/od/bez
  s2u1l13: 'imenice-prvo-sklonjenje', // отрицание + генитив
  s2u1l14: 'imenice-prvo-sklonjenje', // dativ
  s2u1l15: 'imenice-prvo-sklonjenje', // akuzativ
  s2u1l16: 'predlozi', // za/preko
  s2u1l17: 'imenice-prvo-sklonjenje', // vokativ
  s2u1l18: 'predlozi', // lokativ
  s2u1l19: 'predlozi', // instrumental
  s2u1l20: 'imenice-prvo-sklonjenje', // обзор 7 падежей
  s2u1l21: 'imenice-rod-broj', // мн.ч.
  s2u1l22: 'predlozi', // u/na
  s2u1l23: 'zamenice-prisvojne-pokazne', // moj/tvoj/njegov
  s2u1l24: 'zamenice-kratke', // клитики me/te/ga/je

  // Модуль 4 (A2, время и вид: perfekt / futur / вид / imperativ)
  s3u1l1: 'glagoli-perfekat', // Perfekt: ja sam čitao
  s3u1l2: 'glagoli-perfekat', // причастие -o/-la/-li
  s3u1l3: 'glagoli-perfekat', // мн.ч.
  s3u1l4: 'glagoli-povratni', // perfekt с возвратными
  s3u1l5: 'glagoli-futur', // futur I
  s3u1l6: 'glagoli-futur', // futur: вопрос и отрицание
  s3u1l7: 'glagoli-perfekat', // perfekt или prezent
  s3u1l8: 'glagoli-futur', // futur: da + prezent
  s3u1l9: 'glagoli-perfekat', // причастие -ao/-io/-eo
  s3u1l10: 'glagoli-futur', // futur: тренировка
  s3u1l11: 'glagoli-perfekat', // рассказ о прошлом
  s3u1l12: 'glagoli-perfekat', // практика
  s3u1l13: 'glagoli-vid', // pisati/napisati
  s3u1l14: 'glagoli-vid', // приставки na-, pro-, po-
  s3u1l15: 'glagoli-imperativ', // imperativ: idi, čitaj
  s3u1l16: 'glagoli-imperativ', // -te
  s3u1l17: 'glagoli-imperativ', // ne čitaj
  s3u1l18: 'glagoli-imperativ', // nemoj
  s3u1l19: 'glagoli-vid', // вид в императиве
  s3u1l20: 'glagoli-vid', // ići/dolaziti
  s3u1l21: 'glagoli-vid', // вид в прошлом
  s3u1l22: 'glagoli-vid', // вид в будущем
  s3u1l23: 'glagoli-aorist', // аорист и impf
  s3u1l24: 'glagoli-perfekat', // рассказ о выходных
  s3u1l25: 'glagoli-vid', // время и вид: практика

  // Модуль 5 (B1, kondicional, причастия, se-глаголы, предлоги и связи)
  s4u1l1: 'glagoli-kondicional', // ja bih čitao
  s4u1l2: 'glagoli-kondicional', // лица bi
  s4u1l3: 'glagoli-kondicional', // voleo bih
  s4u1l4: 'glagoli-kondicional', // da li bi
  s4u1l5: 'glagoli-kondicional', // ako + prezent
  s4u1l6: 'glagoli-kondicional', // ako + kondicional
  s4u1l7: 'glagoli', // деепричастие наст. čitajući
  s4u1l8: 'glagoli', // деепричастие прош. pročitavši
  s4u1l9: 'pasiv', // причастие -n
  s4u1l10: 'pasiv', // причастие -t
  s4u1l11: 'pasiv', // knjiga je napisana
  s4u1l12: 'pasiv', // od strane
  s4u1l13: 'glagoli', // причастие -oći
  s4u1l14: 'glagoli', // причастие -vši
  s4u1l15: 'glagoli', // причастия: практика
  s4u1l16: 'glagoli-kondicional', // bio bih
  s4u1l17: 'glagoli-kondicional', // da sam znao
  s4u1l18: 'glagoli-kondicional', // da + prezent (пожелания)
  s4u1l19: 'glagoli-modalni', // treba da
  s4u1l20: 'glagoli-modalni', // može da se
  s4u1l21: 'glagoli-modalni', // mora da se
  s4u1l22: 'glagoli-povratni', // svideti se
  s4u1l23: 'glagoli-povratni', // bojati se
  s4u1l24: 'glagoli-povratni', // sastati se
  s4u1l25: 'pasiv-bezlicne', // se как пассив
  s4u1l26: 'glagoli-povratni', // se-глаголы: обзор
  s4u1l27: 'predlozi', // pre, posle
  s4u1l28: 'predlozi', // od...do, za
  s4u1l29: 'veznici', // i, a, ali, jer
  s4u1l30: 'slozene-recenice', // da, što, kako
  s4u1l31: 'predlozi', // kod + genitiv
  s4u1l32: 'predlozi', // kroz, kraj, pored, uz
  s4u1l33: 'predlozi', // ka, prema, do
  s4u1l34: 'predlozi', // сводная практика
  s4u1l35: 'pridevi-komparativ', // bolji, veći, manji
  s4u1l36: 'pridevi-komparativ', // nego, od
  s4u1l37: 'pridevi-komparativ', // najbolji
  s4u1l38: 'prilozi', // brzo, sporo, dobro
  s4u1l39: 'prilozi', // ovde, tamo, gore
  s4u1l40: 'prilozi', // sada, kasnije, uvek
  s4u1l41: 'prilozi', // jednom, dva puta
  s4u1l42: 'brojevi', // prvi, drugi, treći
  s4u1l43: 'brojevi', // sto, hiljadu, milion
  s4u1l44: 'brojevi', // дата
  s4u1l45: 'brojevi', // koliko je sati
  s4u1l46: 'brojevi', // dinar, cena
  s4u1l57: 'veznici', // mislim da, po meni
  s4u1l58: 'slozene-recenice', // dok, čim, pre nego što
  s4u1l59: 'slozene-recenice', // iako, mada
  s4u1l60: 'slozene-recenice', // итоговая практика

  // Модуль 6 (B1→B2, косвенная речь и сложный синтаксис)
  s5u1l1: 'slozene-recenice', // kaže da
  s5u1l2: 'slozene-recenice', // rekao je da
  s5u1l3: 'slozene-recenice', // косвенный вопрос da li
  s5u1l4: 'slozene-recenice', // šta/ko/kako
  s5u1l5: 'slozene-recenice', // команда da+prezent
  s5u1l6: 'slozene-recenice', // практика
  s5u1l7: 'zamenice-upitne', // koji
  s5u1l8: 'zamenice-upitne', // koji по падежам
  s5u1l9: 'zamenice-upitne', // čiji
  s5u1l10: 'zamenice-upitne', // koji с предлогами
  s5u1l11: 'zamenice-upitne', // практика
  s5u1l12: 'veznici', // zato što, jer
  s5u1l13: 'glagoli-kondicional', // da bih
  s5u1l14: 'veznici', // iako, uprkos
  s5u1l15: 'veznici', // dok, čim, nakon što
  s5u1l16: 'veznici', // ukoliko
  s5u1l17: 'veznici', // kao da
  s5u1l18: 'veznici', // практика
  s5u1l19: 'enklitike', // клитики на втором месте
  s5u1l20: 'zamenice-kratke', // me/te/ga/je
  s5u1l21: 'zamenice-kratke', // двойные клитики
  s5u1l22: 'red-reci', // порядок и акцент
  s5u1l23: 'red-reci', // практика
  s5u1l24: 'veznici-recce-uzvici', // dakle, znači
  s5u1l25: 'veznici-recce-uzvici', // naravno, možda
  s5u1l26: 'veznici-recce-uzvici', // čini se da
  s5u1l27: 'veznici-recce-uzvici', // ukratko, uopšte
  s5u1l28: 'veznici-recce-uzvici', // практика
  s5u1l29: 'pasiv-bezlicne', // mora se
  s5u1l30: 'pasiv-bezlicne', // hladno mi je
  s5u1l31: 'pasiv-bezlicne', // lako je reći
  s5u1l32: 'pasiv-bezlicne', // практика
  s5u1l33: 'veznici-recce-uzvici', // upravo, baš, čak
  s5u1l34: 'veznici-recce-uzvici', // ipak, ionako
  s5u1l35: 'veznici-recce-uzvici', // samo, jedino, bar
  s5u1l36: 'veznici-recce-uzvici', // практика
  s5u1l37: 'slozene-recenice', // siguran sam da
  s5u1l38: 'slozene-recenice', // bojim se da
  s5u1l39: 'slozene-recenice', // žao mi je što
  s5u1l40: 'slozene-recenice', // практика
  s5u1l41: 'slozene-recenice', // хронология
  s5u1l42: 'slozene-recenice', // причины и следствия
  s5u1l43: 'slozene-recenice', // прошлое vs настоящее
  s5u1l44: 'slozene-recenice', // связный текст
  s5u1l49: 'slozene-recenice', // po mom mišljenju
  s5u1l50: 'slozene-recenice', // slažem se
  s5u1l51: 'slozene-recenice', // итоговая практика

  // Модуль 7 (B2: ekavica/ijekavica, словообразование, стили)
  s6u1l1: 'grafika-fonetika', // два стандарта
  s6u1l2: 'pravopis-interpunkcija', // e → ije
  s6u1l3: 'pravopis-interpunkcija', // где je не меняется
  s6u1l4: 'pravopis-interpunkcija', // videti/vidjeti
  s6u1l5: 'pravopis-interpunkcija', // ovde/ovdje
  s6u1l6: 'pravopis-interpunkcija', // beo/bijel
  s6u1l7: 'pravopis-interpunkcija', // sreda/srijeda
  s6u1l8: 'pravopis-interpunkcija', // lek/lijek
  s6u1l9: 'grafika-fonetika', // чтение ijekavica
  s6u1l10: 'pravopis-interpunkcija', // тренировка e → ije
  s6u1l11: 'grafika-fonetika', // понимание ijekavica
  s6u1l12: 'grafika-fonetika', // итог: два стандарта
  s6u1l14: 'glagoli-vid', // приставки и вид
  s6u1l24: 'glagoli-vid', // приставка меняет вид
  s6u1l32: 'zamenice-lice', // ti и Vi
  s6u1l33: 'glagoli-kondicional', // bih li mogli
  s6u1l34: 'veznici-recce-uzvici', // bre, brate, ajde
  s6u1l35: 'veznici-recce-uzvici', // baš, ipak, zar, valjda
  s6u1l37: 'glagoli-kondicional', // смягчение bih
  s6u1l38: 'veznici', // письменные связки
  s6u1l39: 'pasiv-bezlicne', // navodi se, saopšteno je
  s6u1l44: 'glagoli-kondicional', // формальный регистр
  s6u1l47: 'veznici', // ukratko, zapravo
  s6u1l48: 'veznici', // аргументы
  s6u1l51: 'grafika-fonetika', // финал ekavica/ijekavica

  // Модуль 8 (B2→C1, мнение и аргументация) — новая пересборка
  s7u2l14: 'veznici', // тезис
  s7u2l15: 'veznici', // jer/zato što
  s7u2l16: 'veznici', // пример
  s7u2l17: 'veznici', // stoga/dakle
  s7u2l18: 'veznici', // međutim/ipak
  s7u2l19: 'veznici', // iako/ма kako
  s7u2l20: 'veznici', // вопрос-возражение
  s7u2l21: 'veznici', // да, ali
  s7u2l22: 'veznici', // резюме
  s7u2l23: 'veznici', // дискуссия
  s7u2l24: 'veznici', // письменная аргументация
  s7u2l25: 'veznici', // тренировка связок
  s7u2l26: 'veznici', // обзор
  s7u4l40: 'glagoli-kondicional', // kondicional II
  s7u4l41: 'glagoli-kondicional', // da sam znao
  s7u4l42: 'glagoli-kondicional', // šta bi bilo
  s7u4l43: 'glagoli-kondicional', // kad bi samo
  s7u4l44: 'glagoli-kondicional', // совет задним числом
  s7u4l45: 'glagoli-kondicional', // ako bude
  s7u4l46: 'glagoli-kondicional', // будущее в прошлом
  s7u4l47: 'glagoli-kondicional', // мягкие просьбы
  s7u4l48: 'glagoli-kondicional', // предположение о прошлом
  s7u4l49: 'glagoli-kondicional', // гипотетика в споре
  s7u4l50: 'glagoli-kondicional', // тренировка
  s7u4l51: 'glagoli-kondicional', // гипотетика в письме
  s7u4l52: 'glagoli-kondicional', // обзор

  // Модуль 9 (C1, культура речи и беглость) — новая пересборка
  s8u1l1: 'pravopis-interpunkcija', // норма
  s8u1l3: 'veznici-recce-uzvici', // согласованное отрицание
  s8u1l8: 'veznici-recce-uzvici', // вежливая поправка
  s8u1l9: 'veznici-recce-uzvici', // тавтология
  s8u1l10: 'veznici-recce-uzvici', // связки речи
  s8u2l14: 'veznici-recce-uzvici', // дискурс
  s8u2l15: 'veznici-recce-uzvici', // передать слово
  s8u2l16: 'veznici-recce-uzvici', // слушание
  s8u2l17: 'veznici-recce-uzvici', // реакции
  s8u2l18: 'slozene-recenice', // уточнить
  s8u2l19: 'veznici-recce-uzvici', // переспрос
  s8u2l20: 'veznici-recce-uzvici', // завершить
  s8u2l21: 'veznici', // уступка
  s8u2l22: 'veznici-recce-uzvici', // перебить
  s8u2l23: 'veznici-recce-uzvici', // телефон
  s8u2l24: 'slozene-recenice', // пересказ
  s8u3l31: 'tvorba-reci', // nadimak
  s8u3l34: 'grafika-fonetika', // pesma/pjesma
  s8u4l43: 'slozene-recenice', // пересказ
  s8u4l46: 'slozene-recenice', // рассказ о себе
  s8u4l48: 'slozene-recenice', // решить проблему
  s8u4l51: 'slozene-recenice', // итог грамматики
};

/** Тема грамматики для урока (id вида «s4u1l10»). */
export function grammarTopicForLesson(lessonId: string): string | undefined {
  if (OVERRIDES[lessonId]) return OVERRIDES[lessonId];
  const sectionPrefix = lessonId.slice(0, 2);
  return DEFAULT_BY_SECTION[sectionPrefix];
}
