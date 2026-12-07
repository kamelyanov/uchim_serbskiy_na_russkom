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
  {
    id: 'drz',
    root: 'drž',
    gloss: 'держ- (держать)',
    insight:
      'država — «государство», буквально «то, что держит» (власть). Чередование ž как в русском «держать/держу». održati — не только «поддержать», но и «состояться»: predavanje se održava — «лекция состоится».',
    members: [
      { word: 'držati', ru: 'держать', parts: ['drž', 'ati'] },
      { word: 'država', ru: 'государство', parts: ['drž', 'ava'] },
      { word: 'državni', ru: 'государственный', parts: ['drž', 'avni'] },
      { word: 'zadržati', ru: 'удержать', parts: ['za', 'drž', 'ati'] },
      { word: 'održati', ru: 'поддержать; провести (о событии)', parts: ['o', 'drž', 'ati'] },
      { word: 'zadrška', ru: 'задержка', parts: ['zadr', 'ška'] },
    ],
  },
  {
    id: 'misl',
    root: 'misl',
    gloss: 'мысл- (думать)',
    insight:
      'Точная калька русского: misliti — «думать», mišljenje — «мнение» (ср. «мышление»). Чередование s↔š перед j — то же, что в русском «мысль → мышление». Misao — «мысль».',
    members: [
      { word: 'misliti', ru: 'думать', parts: ['misl', 'iti'] },
      { word: 'mišljenje', ru: 'мнение', parts: ['mišl', 'jenje'] },
      { word: 'razmišljati', ru: 'размышлять', parts: ['raz', 'mišlj', 'ati'] },
      { word: 'razmišljanje', ru: 'размышление', parts: ['raz', 'mišlj', 'anje'] },
      { word: 'mislilac', ru: 'мыслитель', parts: ['misl', 'ilac'] },
      { word: 'zamišljati', ru: 'задумывать; воображать', parts: ['za', 'mišlj', 'ati'] },
    ],
  },
  {
    id: 'igra',
    root: 'igr',
    gloss: 'игр- (играть)',
    insight:
      'Полный параллелизм с русским: igrati — «играть», igrač — «игрок», igraonica — «игровая комната». Суффикс -aonica «место» уже знаком: čitaonica, učionica.',
    members: [
      { word: 'igrati', ru: 'играть', parts: ['igr', 'ati'] },
      { word: 'igra', ru: 'игра', parts: ['igr', 'a'] },
      { word: 'igranje', ru: 'играние; игра', parts: ['igr', 'anje'] },
      { word: 'igrač', ru: 'игрок', parts: ['igr', 'ač'] },
      { word: 'igraonica', ru: 'игровая (комната)', parts: ['igr', 'aonica'] },
      { word: 'odigrati', ru: 'сыграть; отыграть', parts: ['od', 'igr', 'ati'] },
    ],
  },
  {
    id: 'kup',
    root: 'kup',
    gloss: 'куп- (покупать)',
    insight:
      'Видовая пара kupovati (нсв) / kupiti (св) — «покупать/купить», как в русском. Kupac — «покупатель» (суффикс -ac деятеля). Русское «купить» — родственное слово, отсюда прозрачность.',
    members: [
      { word: 'kupiti', ru: 'купить', parts: ['kup', 'iti'] },
      { word: 'kupovati', ru: 'покупать', parts: ['kup', 'ovati'] },
      { word: 'kupac', ru: 'покупатель', parts: ['kup', 'ac'] },
      { word: 'kupnja', ru: 'покупка', parts: ['kup', 'nja'] },
      { word: 'kupovina', ru: 'покупка; торговля', parts: ['kup', 'ovina'] },
    ],
  },
  {
    id: 'put',
    root: 'put',
    gloss: 'пут- (путь)',
    insight:
      'Put — «путь» (и «дорога»): putovati — «путешествовать», putnik — «пассажир». Putopis — «путевые заметки», собрано как в русском: puto+pis, «путь+письмо».',
    members: [
      { word: 'put', ru: 'путь; дорога', parts: ['put'] },
      { word: 'putovati', ru: 'путешествовать; ехать', parts: ['put', 'ovati'] },
      { word: 'putovanje', ru: 'путешествие; поездка', parts: ['put', 'ovanje'] },
      { word: 'putnik', ru: 'пассажир; путник', parts: ['put', 'nik'] },
      { word: 'putnica', ru: 'пассажирка', parts: ['put', 'nica'] },
      { word: 'putopis', ru: 'путевые заметки', parts: ['puto', 'pis'] },
    ],
  },
  {
    id: 'ruk',
    root: 'ruk',
    gloss: 'рук- (рука)',
    insight:
      'Ruka — «рука», ručni — «ручной» (чередование k↔č, как в русском). Ručak — «обед»: буквально «ручное», еда, которую едят руками. Rukavica — «перчатка», буквально «рукавица».',
    members: [
      { word: 'ruka', ru: 'рука', parts: ['ruk', 'a'] },
      { word: 'ručni', ru: 'ручной', parts: ['ruč', 'ni'] },
      { word: 'ručak', ru: 'обед', parts: ['ruč', 'ak'] },
      { word: 'ručati', ru: 'обедать', parts: ['ruč', 'ati'] },
      { word: 'rukavica', ru: 'перчатка', parts: ['ruk', 'avica'] },
      { word: 'rukovanje', ru: 'рукопожатие; управление', parts: ['rukov', 'anje'] },
    ],
  },
  {
    id: 'svet',
    root: 'svet',
    gloss: 'свет- (свет / мир)',
    insight:
      'Svet — и «свет», и «мир», как в русском «белый свет». Svetionik — «маяк» (светильник-указатель). Svetlost — «свет, светлость» (суффикс -ost как в «-ость»).',
    members: [
      { word: 'svet', ru: 'свет; мир', parts: ['svet'] },
      { word: 'svetlost', ru: 'свет; светлость', parts: ['svet', 'lost'] },
      { word: 'svetao', ru: 'светлый', parts: ['svet', 'ao'] },
      { word: 'svetionik', ru: 'маяк', parts: ['svet', 'ionik'] },
      { word: 'osvetliti', ru: 'осветить', parts: ['o', 'svet', 'liti'] },
      { word: 'svetlo', ru: 'светло', parts: ['svet', 'lo'] },
    ],
  },
  {
    id: 'gled',
    root: 'gled',
    gloss: 'гляд- (смотреть)',
    insight:
      'Один из самых продуктивных корней: gledati — «смотреть», pogledati — «посмотреть», pregledati — «просмотреть/осмотреть», izgled — «вид, наружность». Izgledati — «выглядеть»: Izgleda da... — «Похоже, что...» (уже знакомая связка!).',
    members: [
      { word: 'gledati', ru: 'смотреть', parts: ['gled', 'ati'] },
      { word: 'pogledati', ru: 'посмотреть', parts: ['po', 'gled', 'ati'] },
      { word: 'pregledati', ru: 'просмотреть; осмотреть', parts: ['pre', 'gled', 'ati'] },
      { word: 'izgled', ru: 'вид; наружность', parts: ['iz', 'gled'] },
      { word: 'izgledati', ru: 'выглядеть; казаться', parts: ['iz', 'gled', 'ati'] },
      { word: 'gledalac', ru: 'зритель', parts: ['gled', 'alac'] },
      { word: 'gledanje', ru: 'просмотр (ТВ)', parts: ['gled', 'anje'] },
    ],
  },
  {
    id: 'slus',
    root: 'sluš',
    gloss: 'слуш- (слушать)',
    insight:
      'slušati — «слушать», poslušati — «послушать». Slušalica — «наушник» (буквально «слушалочка», деминутив!). Суффикс -alac/-alica знаком по čitalac, a слово slušanje — «аудирование».',
    members: [
      { word: 'slušati', ru: 'слушать', parts: ['sluš', 'ati'] },
      { word: 'poslušati', ru: 'послушать', parts: ['po', 'sluš', 'ati'] },
      { word: 'slušalac', ru: 'слушатель', parts: ['sluš', 'alac'] },
      { word: 'slušalica', ru: 'наушник', parts: ['sluš', 'alica'] },
      { word: 'slušanje', ru: 'слушание; аудирование', parts: ['sluš', 'anje'] },
    ],
  },
  {
    id: 'vid',
    root: 'vid',
    gloss: 'вид- (видеть)',
    insight:
      'videti — «видеть», vidik — «вид, горизонт», vidljiv — «видимый». Приставки: predvideti — «предвидеть», uvod? нет — uvideti — «увидеть, понять». Videti/vidjeti — глагол-эталон для ekavica/ijekavica (Модуль 7).',
    members: [
      { word: 'videti', ru: 'видеть', parts: ['vid', 'eti'] },
      { word: 'vidik', ru: 'вид; горизонт', parts: ['vid', 'ik'] },
      { word: 'vidljiv', ru: 'видимый', parts: ['vid', 'ljiv'] },
      { word: 'predvideti', ru: 'предвидеть', parts: ['pred', 'vid', 'eti'] },
      { word: 'uvideti', ru: 'увидеть; понять', parts: ['u', 'vid', 'eti'] },
      { word: 'viđenje', ru: 'видение; мнение', parts: ['viđ', 'enje'] },
    ],
  },
  {
    id: 'vrat',
    root: 'vrat',
    gloss: 'врат- (вернуть)',
    insight:
      'vratiti — «вернуть», povratak — «возвращение» (суффикс -atak как в «возврат»). Vrata — «дверь» (мн.ч.; единственное «врата» — книжное). Один корень — и возврат, и двери: славянская многозначность.',
    members: [
      { word: 'vratiti', ru: 'вернуть', parts: ['vrat', 'iti'] },
      { word: 'povratak', ru: 'возвращение', parts: ['po', 'vrat', 'ak'] },
      { word: 'vraćati', ru: 'возвращать (несов. вид)', parts: ['vrać', 'ati'] },
      { word: 'vrata', ru: 'дверь; врата', parts: ['vrat', 'a'] },
    ],
  },
  {
    id: 'mer',
    root: 'mer',
    gloss: 'мер- (мерить)',
    insight:
      'meriti — «мерить», mera — «мера», merenje — «измерение». Сложное: primerno — «примерно» (primer + -no). Как в русском: без меры не разберёшь.',
    members: [
      { word: 'meriti', ru: 'мерить', parts: ['mer', 'iti'] },
      { word: 'izmeriti', ru: 'измерить', parts: ['iz', 'mer', 'iti'] },
      { word: 'mera', ru: 'мера', parts: ['mer', 'a'] },
      { word: 'merenje', ru: 'измерение', parts: ['mer', 'enje'] },
      { word: 'primerno', ru: 'примерно', parts: ['primer', 'no'] },
    ],
  },
  {
    id: 'kljuc',
    root: 'ključ',
    gloss: 'ключ- (ключ)',
    insight:
      'ključ — и «ключ», и «кран» (водоключ!). Zaključati — «запереть», otključati — «отпереть» (как в русском «заключить/открыть ключом»). Ključan — «ключевой, решающий».',
    members: [
      { word: 'ključ', ru: 'ключ; кран', parts: ['ključ'] },
      { word: 'zaključati', ru: 'запереть; заключить', parts: ['za', 'ključ', 'ati'] },
      { word: 'otključati', ru: 'отпереть; открыть (ключом)', parts: ['ot', 'ključ', 'ati'] },
      { word: 'ključan', ru: 'ключевой; решающий', parts: ['ključ', 'an'] },
    ],
  },
  {
    id: 'dan',
    root: 'dan',
    gloss: 'дн- (день)',
    insight:
      'dan — «день», dnevni — «дневной, ежедневный», dnevnik — «дневник». Današnji — «сегодняшний» (данас «сегодня» + -šnji). Суффикс -šnji образует «сегодняшний/вчерашний» — как в русском.',
    members: [
      { word: 'dan', ru: 'день', parts: ['dan'] },
      { word: 'dnevni', ru: 'дневной; ежедневный', parts: ['dnev', 'ni'] },
      { word: 'dnevnik', ru: 'дневник', parts: ['dnev', 'nik'] },
      { word: 'današnji', ru: 'сегодняшний', parts: ['današnj', 'i'] },
      { word: 'jučerašnji', ru: 'вчерашний', parts: ['jučerašnj', 'i'] },
      { word: 'danas', ru: 'сегодня', parts: ['dan', 'as'] },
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
