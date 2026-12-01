import type { Theme } from '../types';

// Section 1 — Модуль 2 (A1): «Скелет».
// Ось: biti, imati/nemam, hteti, moći/morati/voleti; род, ovaj/taj/onaj, se, u/na.
// Системный подход: грамматический принцип в каждом уроке, ситуации — скин поверх.

export const section1Units: Theme[] = [
  {
    id: 's1u1',
    titleRu: 'Biti и скелет фразы',
    titleSr: 'Biti i skelet fraze',
    icon: 'MessageCircle',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'jesam: я есть, ты есть',
        paragraphs: [
          'Глагол biti в презенте имеет особую форму jesam: ja sam, ti si, on/ona je.',
          'Отрицание — слитно: ne + jesam = nisam, nisi, nije.',
        ],
        examples: [
          { sr: 'Ja sam student.', ru: 'Я студент.' },
          { sr: 'Ti si iz Rusije.', ru: 'Ты из России.' },
          { sr: 'Ona je lepa.', ru: 'Она красивая.' },
          { sr: 'Ja nisam umoran.', ru: 'Я не устал.' },
        ],
      },
      {
        heading: 'Вопрос: da li и li',
        paragraphs: [
          'Нейтральный вопрос: «Da li + предложение?» — Da li si student?',
          'Короткая форма: глагол + li — Jesi li student? / Da li si ti student?',
        ],
        examples: [
          { sr: 'Da li si umoran?', ru: 'Ты устал?' },
          { sr: 'Jesi li iz Moskve?', ru: 'Ты из Москвы?' },
          { sr: 'Da li je ovo knjiga?', ru: 'Это книга?' },
        ],
      },
      {
        heading: 'imati, hteti и слитные отрицания',
        paragraphs: [
          'imati: imam, imaš, ima. Отрицание слитно: ne + imam = nemam.',
          'hteti: hoću, hoćeš, hoće. Будущее/намерение: краткая форма ću, ćeš, će.',
          'Такой же фокус слияния: ne + hoću = neću.',
        ],
        examples: [
          { sr: 'Imam brata.', ru: 'У меня есть брат.' },
          { sr: 'Nemam vremena.', ru: 'У меня нет времени.' },
          { sr: 'Hoću da čitam.', ru: 'Я хочу читать.' },
          { sr: 'Ću da čitam.', ru: 'Я буду читать.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's1u1l1',
        titleRu: 'jesam: sam, si, je',
        titleSr: 'Jesam',
        insight:
          '«Ja sam» — буквально «я есть», но без русского «есть»: глагол здесь обязателен, без него фраза не стоит. Запомни три формы: sam (я), si (ты), je (он/она) — это скелет почти любой сербской фразы.',
        exercises: [
          { type: 'choice', prompt: 'Я студент', promptLang: 'ru', options: ['Ja sam student', 'Ja si student', 'Ja je student', 'Ja jeste student'], answer: 0 },
          { type: 'blank', ru: 'Ты из России.', before: 'Ti ', after: ' iz Rusije.', answer: 'si', options: ['sam', 'si', 'je'] },
          { type: 'blank', ru: 'Она красивая.', before: 'Ona ', after: ' lepa.', answer: 'je', options: ['sam', 'si', 'je'] },
          { type: 'match', pairs: [
            { sr: 'ja sam', ru: 'я есть' },
            { sr: 'ti si', ru: 'ты есть' },
            { sr: 'on je', ru: 'он есть' },
            { sr: 'ona je', ru: 'она есть' },
          ] },
          { type: 'build', ru: 'Я из Москвы.', sr: 'Ja sam iz Moskve.', extra: ['si', 'Beograda'] },
          { type: 'choice', prompt: 'On je lekar', promptLang: 'sr', options: ['Он врач', 'Я врач', 'Ты врач', 'Она врач'], answer: 0 },
          { type: 'minimal-pair', ru: 'Я устал', options: ['Ja sam umoran', 'Ja si umoran'], answer: 0 },
        ],
      },
      {
        id: 's1u1l2',
        titleRu: 'nisam и вопрос da li',
        titleSr: 'Nisam i da li',
        insight:
          'Отрицание у biti слитное: ne + sam = nisam, ne + si = nisi, ne + je = nije. А вопрос строится без перестановки слов — просто добавь «Da li» в начало, как русское «ли».',
        exercises: [
          { type: 'transform', sr: 'Ja sam umoran.', ru: 'Я устал.', instruction: 'Сделайте отрицание', options: ['Ja nisam umoran.', 'Ja ne sam umoran.', 'Ja sam ne umoran.'], answer: 0 },
          { type: 'transform', sr: 'Ti si student.', ru: 'Ты студент.', instruction: 'Сделайте вопрос', options: ['Da li si student?', 'Student li da si?', 'Si da li student?'], answer: 0 },
          { type: 'blank', ru: 'Он не врач.', before: 'On ', after: ' lekar.', answer: 'nije', options: ['nisam', 'nisi', 'nije'] },
          { type: 'choice', prompt: 'Da li si iz Beograda?', promptLang: 'sr', options: ['Ты из Белграда?', 'Ты не из Белграда', 'Он из Белграда?', 'Я из Белграда'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nisam', ru: 'я не (есть)' },
            { sr: 'nisi', ru: 'ты не (есть)' },
            { sr: 'nije', ru: 'он/она не (есть)' },
            { sr: 'da li', ru: 'ли (вопрос)' },
          ] },
          { type: 'build', ru: 'Я не студент.', sr: 'Ja nisam student.', extra: ['sam', 'lekar'] },
          { type: 'build', ru: 'Ты устал?', sr: 'Da li si umoran?', extra: ['nisam', 'student'] },
        ],
      },
      {
        id: 's1u1l3',
        titleRu: 'imati: imam и nemam',
        titleSr: 'Imati',
        insight:
          '«Nemam» — слияние «ne + imam»: отрицание прирастает к глаголу и становится одним словом. А «vremena» в «Nemam vremena» — родительный падеж: после отрицания сербский, как и русский, требует «нет чего?».',
        exercises: [
          { type: 'choice', prompt: 'У меня есть брат', promptLang: 'ru', options: ['Imam brata', 'Imaš brata', 'Nemam brata', 'Ima brata'], answer: 0 },
          { type: 'transform', sr: 'Imam vremena.', ru: 'У меня есть время.', instruction: 'Сделайте отрицание', options: ['Nemam vremena.', 'Ne imam vremena.', 'Imam ne vremena.'], answer: 0 },
          { type: 'blank', ru: 'У тебя есть сестра.', before: 'Ti ', after: ' sestru.', answer: 'imaš', options: ['imam', 'imaš', 'ima'] },
          { type: 'match', pairs: [
            { sr: 'imam', ru: 'у меня есть' },
            { sr: 'imaš', ru: 'у тебя есть' },
            { sr: 'ima', ru: 'у него/неё есть' },
            { sr: 'nemam', ru: 'у меня нет' },
          ] },
          { type: 'build', ru: 'У меня есть время.', sr: 'Imam vremena.', extra: ['nemam', 'brata'] },
          { type: 'choice', prompt: 'Nemam brata', promptLang: 'sr', options: ['У меня нет брата', 'У меня есть брат', 'У тебя нет брата', 'Мой брат'], answer: 0 },
          { type: 'minimal-pair', ru: 'У меня нет времени', options: ['Nemam vremena', 'Ne imam vremena'], answer: 0 },
        ],
      },
      {
        id: 's1u1l4',
        titleRu: 'hteti: hoću и ću',
        titleSr: 'Hteti',
        insight:
          '«Ću» — укороченное «hoću»: сербский будущий намеренный строится как «я хочу читать» → «ću čitati». Отрицание опять слитное: ne + hoću = neću («не буду/не хочу»).',
        exercises: [
          { type: 'choice', prompt: 'Я хочу читать', promptLang: 'ru', options: ['Hoću da čitam', 'Hoćeš da čitam', 'Neću da čitam', 'Ću da čitam'], answer: 0 },
          { type: 'transform', sr: 'Hoću da idem.', ru: 'Я хочу идти.', instruction: 'Сделайте отрицание', options: ['Neću da idem.', 'Ne hoću da idem.', 'Hoću ne da idem.'], answer: 0 },
          { type: 'blank', ru: 'Ты хочешь пить?', before: 'Da li ', after: ' da piješ?', answer: 'hoćeš', options: ['hoću', 'hoćeš', 'hoće'] },
          { type: 'match', pairs: [
            { sr: 'hoću', ru: 'я хочу' },
            { sr: 'hoćeš', ru: 'ты хочешь' },
            { sr: 'hoće', ru: 'он/она хочет' },
            { sr: 'neću', ru: 'я не хочу/не буду' },
          ] },
          { type: 'build', ru: 'Я буду читать.', sr: 'Ću da čitam.', extra: ['hoću', 'pijem'] },
          { type: 'choice', prompt: 'Neću da idem', promptLang: 'sr', options: ['Я не хочу идти', 'Я хочу идти', 'Ты не хочешь идти', 'Я буду идти'], answer: 0 },
          { type: 'minimal-pair', ru: 'Я буду писать', options: ['Ću da pišem', 'Neću da pišem'], answer: 0 },
        ],
      },
      {
        id: 's1u1l5',
        titleRu: 'moći, morati, voleti',
        titleSr: 'Moći, morati, voleti',
        insight:
          'Три модальных глагола с одинаковой конструкцией: mogu da čitam (могу читать), moram da učim (должен учиться), volim da čitam (люблю читать). Обрати внимание: после них идёт da + презент, а не инфинитив.',
        exercises: [
          { type: 'choice', prompt: 'Я могу читать', promptLang: 'ru', options: ['Mogu da čitam', 'Moram da čitam', 'Volim da čitam', 'Hoću da čitam'], answer: 0 },
          { type: 'choice', prompt: 'Moram da učim', promptLang: 'sr', options: ['Я должен учиться', 'Я могу учиться', 'Я люблю учиться', 'Я хочу учиться'], answer: 0 },
          { type: 'blank', ru: 'Я люблю читать.', before: '', after: ' da čitam.', answer: 'Volim', options: ['Volim', 'Mogu', 'Moram'] },
          { type: 'match', pairs: [
            { sr: 'mogu', ru: 'я могу' },
            { sr: 'moram', ru: 'я должен' },
            { sr: 'volim', ru: 'я люблю' },
            { sr: 'možeš', ru: 'ты можешь' },
          ] },
          { type: 'build', ru: 'Я должен идти.', sr: 'Moram da idem.', extra: ['mogu', 'čitam'] },
          { type: 'build', ru: 'Я люблю читать.', sr: 'Volim da čitam.', extra: ['moram', 'idem'] },
          { type: 'transform', sr: 'Mogu da idem.', ru: 'Я могу идти.', instruction: 'Сделайте отрицание', options: ['Ne mogu da idem.', 'Nemogu da idem.', 'Mogu ne da idem.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's1u2',
    titleRu: 'Род, местоимения, se',
    titleSr: 'Rod, zamenice, se',
    icon: 'Users',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Род по окончанию',
        paragraphs: [
          'Как в русском: -a → женский (žena, knjiga), согласный → мужской (grad, lekar), -o/-e → средний (selo, more).',
          'Прилагательное согласуется: dobar grad, dobra žena, dobro selo.',
        ],
        examples: [
          { sr: 'dobar grad', ru: 'хороший город' },
          { sr: 'dobra knjiga', ru: 'хорошая книга' },
          { sr: 'dobro selo', ru: 'хорошее село' },
        ],
      },
      {
        heading: 'ovaj, taj, onaj',
        paragraphs: [
          'Три степени «этот»: ovaj — близко (этот), taj — нейтрально (тот), onaj — далеко (вон тот).',
          'Согласуются по роду: ova žena, ono selo.',
        ],
        examples: [
          { sr: 'ovaj grad', ru: 'этот город' },
          { sr: 'ta knjiga', ru: 'та книга' },
          { sr: 'onaj čovek', ru: 'вон тот человек' },
          { sr: 'ovo selo', ru: 'это село' },
        ],
      },
      {
        heading: 'se и возвратные глаголы',
        paragraphs: [
          '«se» — возвратная частица: zvati se — называться, učiti se — учиться.',
          'Kako se zoveš? — Как ты называешься? (буквально: как себя зовёшь).',
        ],
        examples: [
          { sr: 'Ja se zovem Ana.', ru: 'Меня зовут Анна.' },
          { sr: 'Kako se zoveš?', ru: 'Как тебя зовут?' },
          { sr: 'Učim se srpski.', ru: 'Учусь сербскому.' },
        ],
      },
      {
        heading: 'u/na + локатив и акузатив',
        paragraphs: [
          'Где? → локатив: u školi, na poslu. Куда? → акузатив: u školu, na posao.',
          'Та же система, что в русском: «в школе» / «в школу».',
        ],
        examples: [
          { sr: 'Ja sam u školi.', ru: 'Я в школе.' },
          { sr: 'Idem u školu.', ru: 'Я иду в школу.' },
          { sr: 'Radim na poslu.', ru: 'Я работаю на работе.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's1u1l6',
        titleRu: 'Род по окончанию',
        titleSr: 'Rod imenica',
        insight:
          'Род читается с окончания, как в русском: -a → женский (žena), согласный → мужской (grad), -o/-e → средний (selo, more). Праславянская система общая — думать «по-новому» не нужно.',
        exercises: [
          { type: 'choice', prompt: 'Какого рода «knjiga»?', promptLang: 'ru', options: ['Женского', 'Мужского', 'Среднего'], answer: 0 },
          { type: 'choice', prompt: 'Какого рода «grad»?', promptLang: 'ru', options: ['Мужского', 'Женского', 'Среднего'], answer: 0 },
          { type: 'choice', prompt: 'Какого рода «selo»?', promptLang: 'ru', options: ['Среднего', 'Мужского', 'Женского'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'žena', ru: 'женщина (ж.р.)' },
            { sr: 'grad', ru: 'город (м.р.)' },
            { sr: 'selo', ru: 'село (ср.р.)' },
            { sr: 'more', ru: 'море (ср.р.)' },
            { sr: 'lekar', ru: 'врач (м.р.)' },
          ] },
          { type: 'minimal-pair', ru: 'Хорошая книга', options: ['dobra knjiga', 'dobar knjiga'], answer: 0 },
          { type: 'blank', ru: 'Хороший город', before: 'dobar ', after: '', answer: 'grad', options: ['grad', 'žena', 'selo'] },
          { type: 'build', ru: 'Это хорошее село.', sr: 'Ovo je dobro selo.', extra: ['dobar', 'grad'] },
        ],
      },
      {
        id: 's1u1l7',
        titleRu: 'ovaj, taj, onaj и согласование',
        titleSr: 'Ovaj, taj, onaj',
        insight:
          'Три «этот»: ovaj — рядом, taj — нейтральный, onaj — вон там. Согласование работает по той же схеме, что род: ovaj grad, ova knjiga, ovo selo. Русское «этот/эта/это» — точный аналог.',
        exercises: [
          { type: 'choice', prompt: 'Этот город', promptLang: 'ru', options: ['ovaj grad', 'ova grad', 'ovo grad', 'onaj grad'], answer: 0 },
          { type: 'blank', ru: 'Эта книга', before: '', after: ' knjiga', answer: 'ova', options: ['ovaj', 'ova', 'ovo'] },
          { type: 'blank', ru: 'Это село', before: '', after: ' selo', answer: 'ovo', options: ['ovaj', 'ova', 'ovo'] },
          { type: 'match', pairs: [
            { sr: 'ovaj', ru: 'этот (рядом)' },
            { sr: 'taj', ru: 'тот (нейтр.)' },
            { sr: 'onaj', ru: 'вон тот (далеко)' },
            { sr: 'ova', ru: 'эта' },
            { sr: 'ovo', ru: 'это' },
          ] },
          { type: 'build', ru: 'Эта женщина красивая.', sr: 'Ova žena je lepa.', extra: ['ovaj', 'dobar'] },
          { type: 'choice', prompt: 'Onaj čovek je lekar', promptLang: 'sr', options: ['Вон тот человек — врач', 'Этот человек — врач', 'Эта женщина — врач', 'Тот город — врач'], answer: 0 },
          { type: 'morpheme-build', ru: 'Хороший (м.р.)', morphemes: ['dob', 'ar'], extra: ['ra', 'ro'], word: 'dobar' },
        ],
      },
      {
        id: 's1u1l8',
        titleRu: 'se-глаголы: zvati se',
        titleSr: 'Povratni glagoli',
        insight:
          '«Kako se zoveš?» — буквально «как ты себя зовёшь?»: se — возвратная частица, как русское «-ся». Глагол zvati se = называться, učiti se = учиться. Частица se стоит отдельно, а не на конце.',
        exercises: [
          { type: 'choice', prompt: 'Меня зовут Анна', promptLang: 'ru', options: ['Ja se zovem Ana', 'Ja zovem se Ana', 'Ja sam zovem Ana', 'Se zovem Ana ja'], answer: 0 },
          { type: 'blank', ru: 'Как тебя зовут?', before: 'Kako ', after: ' zoveš?', answer: 'se', options: ['se', 'si', 'je'] },
          { type: 'match', pairs: [
            { sr: 'zovem se', ru: 'меня зовут' },
            { sr: 'zoveš se', ru: 'тебя зовут' },
            { sr: 'učim se', ru: 'я учусь' },
            { sr: 'bavim se', ru: 'я занимаюсь' },
          ] },
          { type: 'build', ru: 'Меня зовут Марко.', sr: 'Ja se zovem Marko.', extra: ['sam', 'Ana'] },
          { type: 'choice', prompt: 'Kako se zoveš?', promptLang: 'sr', options: ['Как тебя зовут?', 'Как ты?', 'Откуда ты?', 'Ты кто?'], answer: 0 },
          { type: 'transform', sr: 'Ja se zovem Ana.', ru: 'Меня зовут Анна.', instruction: 'Сделайте вопрос', options: ['Da li se zoveš Ana?', 'Da li zovem se Ana?', 'Se da li zovem Ana?'], answer: 0 },
        ],
      },
      {
        id: 's1u1l9',
        titleRu: 'u/na: где и куда',
        titleSr: 'Lokativ i akuzativ',
        insight:
          'Предлоги u/na управляют двумя падежами: «где?» → локатив (u školi), «куда?» → акузатив (u školu). Ровно как русское «в школе / в школу» — общая праславянская логика, отличие только в форме окончаний.',
        exercises: [
          { type: 'choice', prompt: 'Я в школе', promptLang: 'ru', options: ['Ja sam u školi', 'Ja sam u školu', 'Ja sam na školi', 'Ja sam školi'], answer: 0 },
          { type: 'choice', prompt: 'Я иду в школу', promptLang: 'ru', options: ['Idem u školu', 'Idem u školi', 'Idem na školu', 'Idem školi'], answer: 0 },
          { type: 'blank', ru: 'Я на работе.', before: 'Ja sam na ', after: '.', answer: 'poslu', options: ['posao', 'poslu', 'posla'] },
          { type: 'match', pairs: [
            { sr: 'u školi', ru: 'в школе (где?)' },
            { sr: 'u školu', ru: 'в школу (куда?)' },
            { sr: 'na poslu', ru: 'на работе' },
            { sr: 'u gradu', ru: 'в городе' },
          ] },
          { type: 'build', ru: 'Я иду на работу.', sr: 'Idem na posao.', extra: ['poslu', 'školu'] },
          { type: 'minimal-pair', ru: 'Я в городе', options: ['Ja sam u gradu', 'Ja sam u grad'], answer: 0 },
          { type: 'transform', sr: 'Ja sam u školi.', ru: 'Я в школе.', instruction: 'Замените «где» на «куда» (я иду)', options: ['Idem u školu.', 'Idem u školi.', 'Idem školi.'], answer: 0 },
        ],
      },
    ],
  },
];
