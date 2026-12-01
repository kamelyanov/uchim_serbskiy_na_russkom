import type { Theme } from '../types';

// Section 0 — «Фонетический код и две азбуки» (A0).
// Методическая ось: звук = буква, ударение, чтение. Когнаты и дельта с русским.

export const section0Units: Theme[] = [
  {
    id: 's0u1',
    titleRu: 'Звук = буква',
    titleSr: 'Zvuk = slovo',
    icon: 'Volume2',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Фонетический принцип',
        paragraphs: [
          'Сербское письмо фонетическое: каждая буква — один звук, каждый звук — одна буква. Нет удвоений букв и непроизносимых букв.',
          'В отличие от русского, гласные НЕ редуцируются: неударное «о» звучит «о», а не «а». «voda» читается «вода», а не «вада».',
        ],
        examples: [
          { sr: 'voda', ru: 'вода' },
          { sr: 'mama', ru: 'мама' },
          { sr: 'auto', ru: 'авто' },
          { sr: 'program', ru: 'програм' },
        ],
      },
      {
        heading: 'Буквы с «птичкой»',
        paragraphs: [
          '«Птичка» (hachek) — механический мягкий знак: s → š (с → ш), z → ž (з → ж), c → č (ц → ч).',
          'Сербских «ч» три: č жёстче русского ч, ć мягче, dž — русское дж.',
        ],
        examples: [
          { sr: 'kosa', ru: 'коса' },
          { sr: 'koša', ru: 'корзина' },
          { sr: 'čaj', ru: 'чай' },
          { sr: 'džem', ru: 'джем' },
        ],
      },
      {
        heading: 'lj, nj и буква j',
        paragraphs: [
          'lj и nj — всегда мягкие ль и нь: ljubav как «любовь», nj как в «конь».',
          'Буква j — всегда русское «й»: maj = май, jogurt = йогурт.',
        ],
        examples: [
          { sr: 'ljubav', ru: 'любовь' },
          { sr: 'knjiga', ru: 'книга' },
          { sr: 'njiva', ru: 'поле' },
          { sr: 'moj', ru: 'мой' },
        ],
      },
    ],
    lessons: [
      {
        id: 's0u1l1',
        titleRu: 'Гласные: а, е, и, о, у',
        titleSr: 'Glasnici',
        insight:
          'В сербском нет редукции гласных: неударное «о» звучит «о», а не «а». Поэтому «voda» читается «вода», а не «вада» — каждая гласная звучит ровно так, как написана.',
        exercises: [
          { type: 'choice', prompt: 'Папа', promptLang: 'ru', options: ['papa', 'pepe', 'pipi', 'pupa'], answer: 0 },
          { type: 'minimal-pair', ru: 'Вода', options: ['voda', 'vada'], answer: 0 },
          { type: 'blank', ru: 'Вода', before: 'v', after: 'da', answer: 'o', options: ['a', 'o', 'u'] },
          { type: 'match', pairs: [
            { sr: 'mama', ru: 'мама' },
            { sr: 'voda', ru: 'вода' },
            { sr: 'auto', ru: 'авто' },
            { sr: 'tamo', ru: 'там' },
            { sr: 'ovde', ru: 'здесь' },
          ] },
          { type: 'build', ru: 'Мама и папа там.', sr: 'Mama i tata tamo.', extra: ['ovde', 'voda'] },
          { type: 'morpheme-build', ru: 'Автомобиль', morphemes: ['a', 'u', 'to'], extra: ['e', 'i'], word: 'auto' },
          { type: 'choice', prompt: 'ovde', promptLang: 'sr', options: ['Там', 'Здесь', 'Вода', 'Авто'], answer: 1 },
        ],
      },
      {
        id: 's0u1l2',
        titleRu: 's/š, z/ž, c/č — птичка-мягкий знак',
        titleSr: 'S, Š, Ž, Č',
        insight:
          'Буквы с «птичкой» — это механическая трансформация: s → š как с → ш, z → ž как з → ж, c → č как ц → ч. Правила искать не нужно — «птичка» и есть правило.',
        exercises: [
          { type: 'minimal-pair', ru: 'Коса (волосы)', options: ['kosa', 'koša'], answer: 0 },
          { type: 'minimal-pair', ru: 'Корзина', options: ['koša', 'kosa'], answer: 0 },
          { type: 'blank', ru: 'Улица', before: 'uli', after: 'a', answer: 'c', options: ['s', 'š', 'c'] },
          { type: 'choice', prompt: 'užas', promptLang: 'sr', options: ['Ужас', 'Уже', 'Узел', 'Уши'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'žena', ru: 'жена' },
            { sr: 'šuma', ru: 'шума' },
            { sr: 'žar', ru: 'жар' },
            { sr: 'sunce', ru: 'солнце' },
            { sr: 'znak', ru: 'знак' },
          ] },
          { type: 'build', ru: 'Жена и девочка.', sr: 'Žena i devojka.', extra: ['čovek', 'šuma'] },
          { type: 'morpheme-build', ru: 'Школа', morphemes: ['š', 'ko', 'la'], extra: ['s', 'ska'], word: 'škola' },
          { type: 'choice', prompt: 'Солнце', promptLang: 'ru', options: ['sunce', 'sunše', 'snuće', 'suče'], answer: 0 },
        ],
      },
      {
        id: 's0u1l3',
        titleRu: 'Мягкие lj и nj, буква j',
        titleSr: 'Lj, Nj, J',
        insight:
          'lj и nj — всегда мягкие ль и нь, как в русских «любовь» и «конь»: читай их как одну мягкую букву. А буква j — всегда русское «й»: maj = «май», а не «мадж».',
        exercises: [
          { type: 'choice', prompt: 'Любовь', promptLang: 'ru', options: ['ljubav', 'lubav', 'ljubov', 'ljubaf'], answer: 0 },
          { type: 'minimal-pair', ru: 'Поле', options: ['njiva', 'niva'], answer: 0 },
          { type: 'blank', ru: 'Книга', before: 'knji', after: 'a', answer: 'g', options: ['g', 'd', 'j'] },
          { type: 'choice', prompt: 'maj', promptLang: 'sr', options: ['Май', 'Моя', 'Мы', 'Мадж'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ljubav', ru: 'любовь' },
            { sr: 'knjiga', ru: 'книга' },
            { sr: 'njiva', ru: 'поле' },
            { sr: 'moj', ru: 'мой' },
            { sr: 'jogurt', ru: 'йогурт' },
          ] },
          { type: 'build', ru: 'Книга и любовь.', sr: 'Knjiga i ljubav.', extra: ['njiva', 'maj'] },
          { type: 'choice', prompt: 'Йогурт', promptLang: 'ru', options: ['jogurt', 'iogurt', 'jogurd', 'jugurt'], answer: 0 },
        ],
      },
      {
        id: 's0u1l4',
        titleRu: 'Три «ч»: č, ć, dž',
        titleSr: 'Č, Ć, Dž',
        insight:
          'Сербских «ч» целых три: č жёстче русского «ч», ć мягче, а dž — русское «дж». По письму разница видна сразу — поэтому сербы их и не путают, а читают как написано.',
        exercises: [
          { type: 'choice', prompt: 'Чай', promptLang: 'ru', options: ['čaj', 'caj', 'ćaj', 'čai'], answer: 0 },
          { type: 'minimal-pair', ru: 'Джем', options: ['džem', 'džes'], answer: 0 },
          { type: 'blank', ru: 'Человек', before: 'čo', after: 'ek', answer: 'v', options: ['v', 'f', 'lj'] },
          { type: 'match', pairs: [
            { sr: 'čaj', ru: 'чай' },
            { sr: 'čovek', ru: 'человек' },
            { sr: 'čokolada', ru: 'шоколад' },
            { sr: 'džem', ru: 'джем' },
            { sr: 'mač', ru: 'меч' },
          ] },
          { type: 'build', ru: 'Чай и джем.', sr: 'Čaj i džem.', extra: ['čokolada', 'mač'] },
          { type: 'morpheme-build', ru: 'Шоколад', morphemes: ['čo', 'ko', 'la', 'da'], extra: ['ćo', 'ča'], word: 'čokolada' },
          { type: 'choice', prompt: 'džem', promptLang: 'sr', options: ['Джем', 'Джаз', 'Дом', 'Дым'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's0u2',
    titleRu: 'Две азбуки и ударение',
    titleSr: 'Dva pisma i akcenat',
    icon: 'Type',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Два письма — один язык',
        paragraphs: [
          'Латиница и кириллица в сербском — одно и то же письмо, буква в букву: čovek = човек, Beograd = Београд.',
          'Выучив одну азбуку, получаешь вторую бесплатно — конверсия всегда детерминированная.',
        ],
        examples: [
          { sr: 'Beograd', ru: 'Београд' },
          { sr: 'Srbija', ru: 'Сербия' },
          { sr: 'hvala', ru: 'хвала' },
          { sr: 'žena', ru: 'жена' },
        ],
      },
      {
        heading: 'Ударение',
        paragraphs: [
          'Ударение в сербском свободное (как в русском), но почти никогда не падает на последний слог в многосложных словах.',
          'Заглавная буква в наших заданиях отмечает ударный слог: BIcikl, poROdica.',
        ],
        examples: [
          { sr: 'BIcikl', ru: 'БИцикл' },
          { sr: 'SLOvo', ru: 'СЛОво' },
          { sr: 'poROdica', ru: 'порОдица' },
          { sr: 'ZDRAvo', ru: 'ЗДРАво' },
        ],
      },
      {
        heading: 'Пиши как слышишь',
        paragraphs: [
          'Принцип Вука Стефановича Караджича: «пиши как говоришь, читай как написано».',
          'Никаких удвоений букв и исторических написаний: program, a не «programm»; gramatika, а не «grammatika».',
        ],
        examples: [
          { sr: 'program', ru: 'програм' },
          { sr: 'gramatika', ru: 'граматика' },
          { sr: 'Bog', ru: 'Бог' },
          { sr: 'hteti', ru: 'хтети (хотеть)' },
        ],
      },
    ],
    lessons: [
      {
        id: 's0u2l1',
        titleRu: 'Латиница и кириллица',
        titleSr: 'Latinica i ćirilica',
        insight:
          'Латиница и кириллица — одно письмо, буква в букву: čovek = човек. Выучив одну азбуку, получаешь вторую бесплатно. А «Beograd» — буквально «белый город»: beo + grad.',
        exercises: [
          { type: 'choice', prompt: 'Сербия', promptLang: 'ru', options: ['Srbija', 'Srbia', 'Serbia', 'Srbja'], answer: 0 },
          { type: 'choice', prompt: 'Beograd', promptLang: 'sr', options: ['Београд', 'Белград', 'Беогрд', 'Беорград'], answer: 0 },
          { type: 'blank', ru: 'Хвала (спасибо)', before: 'hva', after: 'a', answer: 'l', options: ['l', 'r', 'v'] },
          { type: 'match', pairs: [
            { sr: 'hvala', ru: 'хвала' },
            { sr: 'Srbija', ru: 'Сербия' },
            { sr: 'čovek', ru: 'човек' },
            { sr: 'žena', ru: 'жена' },
            { sr: 'džem', ru: 'джем' },
          ] },
          { type: 'minimal-pair', ru: 'Сербия', options: ['Srbija', 'Srbja'], answer: 0 },
          { type: 'build', ru: 'Хвала, Белград!', sr: 'Hvala, Beograd!', extra: ['Srbija', 'žena'] },
          { type: 'morpheme-build', ru: 'Белград', morphemes: ['beo', 'grad'], extra: ['bel', 'grod'], word: 'beograd' },
        ],
      },
      {
        id: 's0u2l2',
        titleRu: 'Ударение: свободное и музыкальное',
        titleSr: 'Akcentovanje',
        insight:
          'Ударение в сербском свободное, как в русском, но почти никогда не падает на последний слог. И в отличие от русского, гласные не «съедаются»: ударный и неударный слоги звучат одинаково чётко.',
        exercises: [
          { type: 'choice', prompt: 'Где ударение в слове «bicikl»?', promptLang: 'ru', options: ['BIcikl', 'biCIkl', 'biciKL'], answer: 0 },
          { type: 'minimal-pair', ru: '«Слово» с ударением', options: ['SLOvo', 'sloVO'], answer: 0 },
          { type: 'choice', prompt: 'Где ударение в слове «zdravo»?', promptLang: 'ru', options: ['ZDRAvo', 'zdraVO'], answer: 0 },
          { type: 'choice', prompt: 'Где ударение в слове «porodica»?', promptLang: 'ru', options: ['POROdica', 'poROdica', 'porodiCA'], answer: 1 },
          { type: 'match', pairs: [
            { sr: 'BIcikl', ru: 'БИцикл' },
            { sr: 'SLOvo', ru: 'СЛОво' },
            { sr: 'ZDRAvo', ru: 'ЗДРАво' },
            { sr: 'poROdica', ru: 'порОдица' },
          ] },
          { type: 'blank', ru: 'МИлица (имя)', before: '', after: 'ica', answer: 'MIL', options: ['MIL', 'MAL', 'LIS'] },
          { type: 'build', ru: 'ПорОдица и БИцикл.', sr: 'PoROdica i BIcikl.', extra: ['SLOvo', 'ZDRAvo'] },
        ],
      },
      {
        id: 's0u2l3',
        titleRu: 'Пиши как слышишь',
        titleSr: 'Piši kako govoriš',
        insight:
          'Принцип Вука: «пиши как говоришь, читай как написано». Отсюда нет удвоений букв и исторических написаний: «program», а не «programm», «Bog», а не «Boch». Услышал — записал, ошибиться нельзя.',
        exercises: [
          { type: 'minimal-pair', ru: 'Как пишется «программ» по-сербски?', options: ['program', 'programm'], answer: 0 },
          { type: 'minimal-pair', ru: 'Как пишется «Бог» по-сербски?', options: ['Bog', 'Boch'], answer: 0 },
          { type: 'choice', prompt: 'Грамматика', promptLang: 'ru', options: ['gramatika', 'grammatika', 'grammatik', 'gramatica'], answer: 0 },
          { type: 'blank', ru: 'Хотеть', before: 'h', after: 'eti', answer: 't', options: ['t', 'd', 'g'] },
          { type: 'match', pairs: [
            { sr: 'program', ru: 'програм' },
            { sr: 'gramatika', ru: 'граматика' },
            { sr: 'Bog', ru: 'Бог' },
            { sr: 'hteti', ru: 'хотеть' },
          ] },
          { type: 'morpheme-build', ru: 'Грамматика', morphemes: ['gra', 'ma', 'ti', 'ka'], extra: ['mm', 'do'], word: 'gramatika' },
          { type: 'build', ru: 'Пиши как слышишь.', sr: 'Piši kako čuješ.', extra: ['govoriš', 'čitaš'] },
        ],
      },
    ],
  },
];
