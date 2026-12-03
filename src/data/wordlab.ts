// Лаборатория словообразования (Фаза 3): корни и словообразовательные семьи.
// parts склеиваются ровно в word (проверяется в WordLabScreen при сборке
// упражнений). Весь контент — латиницей, кириллица — транслитерация в рантайме.

export interface WordLabMember {
  /** Сербское слово целиком. */
  word: string;
  /** Русское значение. */
  ru: string;
  /** Морфемы в порядке сборки: склейка === word. */
  parts: string[];
}

export interface WordLabRoot {
  id: string;
  /** Корень (пишется латиницей). */
  root: string;
  /** Русское значение корня. */
  gloss: string;
  /** Методический инсайт семьи (дельта с русским, чередования). */
  insight: string;
  members: WordLabMember[];
}

export const wordLabRoots: WordLabRoot[] = [
  {
    id: 'pis',
    root: 'pis',
    gloss: 'пис- (писать)',
    insight:
      'Как и в русском «писать», приставки меняют значение предсказуемо: na- (написать), pre- (переписать), is- (выписать), po- (подписать/описать), do- (дописать). Сербский тут почти прозрачен для русского.',
    members: [
      { word: 'pisati', ru: 'писать', parts: ['pis', 'ati'] },
      { word: 'napisati', ru: 'написать', parts: ['na', 'pis', 'ati'] },
      { word: 'prepisati', ru: 'переписать', parts: ['pre', 'pis', 'ati'] },
      { word: 'ispisati', ru: 'выписать', parts: ['is', 'pis', 'ati'] },
      { word: 'potpisati', ru: 'подписать', parts: ['pot', 'pis', 'ati'] },
      { word: 'dopisati', ru: 'дописать', parts: ['do', 'pis', 'ati'] },
      { word: 'pisac', ru: 'писатель', parts: ['pis', 'ac'] },
      { word: 'pisarnica', ru: 'канцелярия (контора)', parts: ['pis', 'arnica'] },
    ],
  },
  {
    id: 'cit',
    root: 'čit',
    gloss: 'чит- (читать)',
    insight:
      'От «читать» образуется целая система: pro- (прочитать), pre- (перечитать), do- (дочитать). Суффикс -ac даёт деятеля: čitalac — «читатель», а -onica — место: čitaonica — «читальня».',
    members: [
      { word: 'čitati', ru: 'читать', parts: ['čit', 'ati'] },
      { word: 'pročitati', ru: 'прочитать', parts: ['pro', 'čit', 'ati'] },
      { word: 'prečitati', ru: 'перечитать', parts: ['pre', 'čit', 'ati'] },
      { word: 'dočitati', ru: 'дочитать', parts: ['do', 'čit', 'ati'] },
      { word: 'čitalac', ru: 'читатель', parts: ['čit', 'alac'] },
      { word: 'čitanje', ru: 'чтение', parts: ['čit', 'anje'] },
      { word: 'čitaonica', ru: 'читальный зал', parts: ['čit', 'aonica'] },
    ],
  },
  {
    id: 'grad',
    root: 'grad',
    gloss: 'город / строить',
    insight:
      'Один корень — два значения, как в русском: grad — «город», graditi — «строить» (ср. «городить»). Суффикс -anin даёт жителя: građanin — «гражданин» (d чередуется в đ, как в русском «город → гражданин»).',
    members: [
      { word: 'grad', ru: 'город', parts: ['grad'] },
      { word: 'graditi', ru: 'строить', parts: ['grad', 'iti'] },
      { word: 'izgraditi', ru: 'построить', parts: ['iz', 'grad', 'iti'] },
      { word: 'sagraditi', ru: 'соорудить', parts: ['sa', 'grad', 'iti'] },
      { word: 'gradnja', ru: 'стройка', parts: ['grad', 'nja'] },
      { word: 'građanin', ru: 'гражданин', parts: ['građ', 'anin'] },
      { word: 'graditelj', ru: 'строитель', parts: ['grad', 'itelj'] },
    ],
  },
  {
    id: 'rad',
    root: 'rad',
    gloss: 'работ- (делать)',
    insight:
      'Корень rad- — «делать, работать»: raditi — «работать», radnik — «работник», radionica — «мастерская» (буквально «место работы»). Приставка u- даёт завершённость: uraditi — «сделать».',
    members: [
      { word: 'raditi', ru: 'работать', parts: ['rad', 'iti'] },
      { word: 'uraditi', ru: 'сделать', parts: ['u', 'rad', 'iti'] },
      { word: 'radnik', ru: 'работник', parts: ['rad', 'nik'] },
      { word: 'radnica', ru: 'работница', parts: ['rad', 'nica'] },
      { word: 'radionica', ru: 'мастерская', parts: ['rad', 'ionica'] },
      { word: 'radno', ru: 'по работе; рабоче', parts: ['rad', 'no'] },
    ],
  },
  {
    id: 'uc',
    root: 'uč',
    gloss: 'уч- (учить)',
    insight:
      'Полный параллелизм с русским: učiti — «учить», učenik — «ученик», učitelj — «учитель», učionica — «класс (учебная комната)». Приставка na- — результат: naučiti — «научить(ся)».',
    members: [
      { word: 'učiti', ru: 'учить', parts: ['uč', 'iti'] },
      { word: 'naučiti', ru: 'научить(ся)', parts: ['na', 'uč', 'iti'] },
      { word: 'učenik', ru: 'ученик', parts: ['uč', 'enik'] },
      { word: 'učenica', ru: 'ученица', parts: ['uč', 'enica'] },
      { word: 'učitelj', ru: 'учитель', parts: ['uč', 'itelj'] },
      { word: 'učionica', ru: 'учебный класс', parts: ['uč', 'ionica'] },
      { word: 'učenje', ru: 'учение', parts: ['uč', 'enje'] },
    ],
  },
  {
    id: 'gov',
    root: 'gov',
    gloss: 'говор- (говорить)',
    insight:
      'Приставки работают как в русском: razgovor — «разговор», dogovor — «договор», izgovor — «изговор, оправдание», pregovori — «переговоры». Один корень — и половина деловой лексики уже знакома.',
    members: [
      { word: 'govoriti', ru: 'говорить', parts: ['govor', 'iti'] },
      { word: 'govor', ru: 'речь; говор', parts: ['govor'] },
      { word: 'razgovor', ru: 'разговор', parts: ['raz', 'govor'] },
      { word: 'dogovor', ru: 'договор', parts: ['do', 'govor'] },
      { word: 'izgovor', ru: 'оправдание', parts: ['iz', 'govor'] },
      { word: 'govornik', ru: 'оратор', parts: ['govor', 'nik'] },
      { word: 'razgovarati', ru: 'разговаривать', parts: ['raz', 'govar', 'ati'] },
    ],
  },
  {
    id: 'zn',
    root: 'zna',
    gloss: 'зна- (знать)',
    insight:
      'zna- — «знать»: znanje — «знание», poznati — «знакомый» (po- как в «познакомый»), saznati — «узнать» (sa- = «со-»). Отрицание ne- + -lica: neznalica — «невежда».',
    members: [
      { word: 'znati', ru: 'знать', parts: ['zna', 'ti'] },
      { word: 'znanje', ru: 'знание', parts: ['zna', 'nje'] },
      { word: 'poznati', ru: 'знакомый; известный', parts: ['po', 'zna', 'ti'] },
      { word: 'poznanik', ru: 'знакомый (человек)', parts: ['po', 'zna', 'nik'] },
      { word: 'saznati', ru: 'узнать', parts: ['sa', 'zna', 'ti'] },
      { word: 'neznalica', ru: 'невежда', parts: ['ne', 'zna', 'lica'] },
      { word: 'prepoznati', ru: 'узнать (распознать)', parts: ['pre', 'po', 'zna', 'ti'] },
    ],
  },
  {
    id: 'nos',
    root: 'nos',
    gloss: 'нос- (нести)',
    insight:
      'Приставки снова русские: iznositi — «вынести», prenositi — «перенести», donositi — «приносить». А po+nos даёт ponos — «гордость» (буквально «по-нос», ср. рус. «поносить» в старом значении «возвысить»).',
    members: [
      { word: 'nositi', ru: 'нести; носить', parts: ['nos', 'iti'] },
      { word: 'iznositi', ru: 'вынести', parts: ['iz', 'nos', 'iti'] },
      { word: 'prenositi', ru: 'переносить', parts: ['pre', 'nos', 'iti'] },
      { word: 'donositi', ru: 'приносить', parts: ['do', 'nos', 'iti'] },
      { word: 'nosač', ru: 'носильщик; носитель', parts: ['nos', 'ač'] },
      { word: 'ponos', ru: 'гордость', parts: ['po', 'nos'] },
      { word: 'ponosan', ru: 'гордый', parts: ['po', 'nos', 'an'] },
    ],
  },
  {
    id: 'ljub',
    root: 'ljub',
    gloss: 'люб- (любить)',
    insight:
      'ljubav — «любовь», ljubiti — «любить». Возвратное zaljubiti se — «влюбиться» (za- здесь как в русском «залюбить», но со значением начала состояния). Прилагательное ljubavni — «любовный».',
    members: [
      { word: 'ljubav', ru: 'любовь', parts: ['ljub', 'av'] },
      { word: 'ljubiti', ru: 'любить; целовать', parts: ['ljub', 'iti'] },
      { word: 'zaljubljen', ru: 'влюблённый', parts: ['za', 'ljub', 'ljen'] },
      { word: 'ljubljenje', ru: 'целование; обожание', parts: ['ljub', 'ljenje'] },
      { word: 'ljubavni', ru: 'любовный', parts: ['ljub', 'avni'] },
    ],
  },
  {
    id: 'vod',
    root: 'vod',
    gloss: 'вод- (вести / вода)',
    insight:
      'voditi — «вести», voda — «вода», vodič — «проводник, путеводитель», vodopad — «водопад» (vodo+pad, буквально «водопад» и по-русски). Сложные слова собираются, как в русском.',
    members: [
      { word: 'voditi', ru: 'вести; водить', parts: ['vod', 'iti'] },
      { word: 'voda', ru: 'вода', parts: ['vod', 'a'] },
      { word: 'vodič', ru: 'проводник; путеводитель', parts: ['vod', 'ič'] },
      { word: 'vodopad', ru: 'водопад', parts: ['vodo', 'pad'] },
      { word: 'izvoditi', ru: 'выводить; исполнять', parts: ['iz', 'vod', 'iti'] },
    ],
  },
];

/** Общий пул морфем-отвлекателей для тренажёра лаборатории. */
export const wordLabDistractors: string[] = [
  'na', 'po', 'pre', 'iz', 'do', 'za', 'u', 'raz', 'pro', 'od',
  'ati', 'iti', 'eti', 'ac', 'ač', 'nik', 'nica', 'telj', 'anje', 'enje',
  'nje', 'ost', 'ica', 'an', 'no', 'ar', 'štvo', 'stvo',
];

/** Уникальные части всех семей — для отвлекателей из «чужих» слов. */
export function otherParts(rootId: string): string[] {
  const set = new Set<string>();
  for (const r of wordLabRoots) {
    if (r.id === rootId) continue;
    for (const m of r.members) for (const p of m.parts) set.add(p);
  }
  return [...set];
}
