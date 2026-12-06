import type { Theme } from '../types';

// Section 3 — Модуль 4 (A2): «Время и вид».
// Ось: perfekt (sam čitao/la), futur I (ću + infinitiv / da+prezent),
// видовая пара (pisati/napisati), imperativ (idi, čitaj / ne čitaj).
// Идентификаторы уроков сохранены (s3u1l1..l25).

export const section3Units: Theme[] = [
  {
    id: 's3u1',
    titleRu: 'Perfekt и futur',
    titleSr: 'Perfekt i futur',
    icon: 'Clock',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Perfekt: прошедшее через jesam + причастие',
        paragraphs: [
          'Perfekt строится из jesam + глагольное причастие: ja sam čitao (я читал, муж.р.), ja sam čitala (я читала, ж.р.), on je čitao, ona je čitala.',
          'В множественном числе: mi smo čitali, vi ste čitali, oni su čitali / one su čitale.',
        ],
        examples: [
          { sr: 'Ja sam čitao knjigu.', ru: 'Я читал книгу (муж.).' },
          { sr: 'Ja sam čitala knjigu.', ru: 'Я читала книгу (жен.).' },
          { sr: 'On je stigao.', ru: 'Он приехал.' },
          { sr: 'Mi smo radili.', ru: 'Мы работали.' },
        ],
      },
      {
        heading: 'Возвратные и perfekt',
        paragraphs: [
          'С se-глаголами причастие идёт после jesam, а se — сразу после jesam: ja sam se zvala? Нет — ja sam se zvao (я назывался).',
          'Причастие согласуется с подлежащим: ja sam se umorio (я устал, муж.), ja sam se umorila (жен.).',
        ],
        examples: [
          { sr: 'Ja sam se umorio.', ru: 'Я устал (муж.).' },
          { sr: 'Ja sam se umorila.', ru: 'Я устала (жен.).' },
          { sr: 'Zvali smo se često.', ru: 'Мы часто звонили друг другу.' },
        ],
      },
      {
        heading: 'Futur I: ću + infinitiv',
        paragraphs: [
          'Будущее: краткая форма ću/ćeš/će/ćemo/ćete/će + инфинитив: Ja ću čitati. Можно и раздельно: Čitaću.',
          'Частица li в будущем: Da li ćeš čitati? = Čitaćeš li? Отрицание: neću + infinitiv.',
        ],
        examples: [
          { sr: 'Ja ću čitati knjigu.', ru: 'Я буду читать книгу.' },
          { sr: 'Da li ćeš doći?', ru: 'Ты придёшь?' },
          { sr: 'Neću raditi.', ru: 'Я не буду работать.' },
          { sr: 'Oni će učiti.', ru: 'Они будут учиться.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's3u1l1',
        titleRu: 'Perfekt: ja sam čitao',
        titleSr: 'Perfekt',
        insight:
          'Прошедшее время в сербском — это не простая форма, а jesam + причастие: ja sam čitao. Причастие несёт РОД подлежащего: мужчина скажет «ja sam čitao», женщина — «ja sam čitala». По причастию видно, кто говорит!',
        exercises: [
          { type: 'choice', prompt: 'Я читал (муж.)', promptLang: 'ru', options: ['Ja sam čitao', 'Ja sam čitala', 'Ja čitao sam', 'Ja sam čita'], answer: 0 },
          { type: 'blank', ru: 'Я читала (жен.).', before: 'Ja sam ', after: ' knjigu.', answer: 'čitala', options: ['čitao', 'čitala', 'čitali'] },
          { type: 'choice', prompt: 'On je stigao', promptLang: 'sr', options: ['Он приехал', 'Я приехал', 'Он приедет', 'Она приехала'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ja sam čitao', ru: 'я читал (муж.)' },
            { sr: 'ja sam čitala', ru: 'я читала (жен.)' },
            { sr: 'on je stigao', ru: 'он приехал' },
            { sr: 'ona je stigla', ru: 'она приехала' },
          ] },
          { type: 'build', ru: 'Я работал вчера.', sr: 'Ja sam radio juče.', extra: ['radila', 'danas'] },
          { type: 'minimal-pair', ru: 'Я смотрел (муж.)', options: ['Ja sam gledao', 'Ja sam gledala'], answer: 0 },
          { type: 'transform', sr: 'On je stigao.', ru: 'Он приехал.', instruction: 'Сделайте «она приехала»', options: ['Ona je stigla.', 'Ona je stigao.', 'Ona stigla je.'], answer: 0 },
        ],
      },
      {
        id: 's3u1l2',
        titleRu: 'Причастие: -o/-la/-li',
        titleSr: 'Glagolski prilog',
        insight:
          'Глагольное причастие меняется как прилагательное: -o (муж.), -la (жен.), -li (мн.ч.): čitao, čitala, čitali. Запомни пару глаголов: radio/radila (работал), stigao/stigla (приехал).',
        exercises: [
          { type: 'blank', ru: 'Мы читали.', before: 'Mi smo ', after: '.', answer: 'čitali', options: ['čitao', 'čitala', 'čitali'] },
          { type: 'choice', prompt: 'Ona je radila', promptLang: 'sr', options: ['Она работала', 'Он работал', 'Они работали', 'Я работал'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'radio', ru: 'работал (муж.)' },
            { sr: 'radila', ru: 'работала (жен.)' },
            { sr: 'radili', ru: 'работали (мн.)' },
            { sr: 'gledala', ru: 'смотрела' },
          ] },
          { type: 'build', ru: 'Она работала.', sr: 'Ona je radila.', extra: ['radio', 'stigao'] },
          { type: 'transform', sr: 'Ja sam radio.', ru: 'Я работал (муж.).', instruction: 'Сделайте «я работала» (жен.)', options: ['Ja sam radila.', 'Ja sam radio.', 'Ja sam radili.'], answer: 0 },
          { type: 'morpheme-build', ru: 'Читали (мн.ч.)', morphemes: ['čit', 'ali'], extra: ['ao', 'ala'], word: 'čitali' },
        ],
      },
      {
        id: 's3u1l3',
        titleRu: 'Perfekt: множественное число',
        titleSr: 'Perfekt: množina',
        insight:
          'Во множественном числе jesam → smo/ste/su, причастие → -li: mi smo čitali, vi ste čitali, oni su čitali. Для женщин можно и -le: one su čitale.',
        exercises: [
          { type: 'blank', ru: 'Мы работали.', before: 'Mi smo ', after: '.', answer: 'radili', options: ['radio', 'radila', 'radili'] },
          { type: 'blank', ru: 'Они приехали.', before: 'Oni su ', after: '.', answer: 'stigli', options: ['stigao', 'stigla', 'stigli'] },
          { type: 'choice', prompt: 'Vi ste čitali knjigu', promptLang: 'sr', options: ['Вы читали книгу', 'Мы читали книгу', 'Они читали книгу', 'Ты читал книгу'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mi smo radili', ru: 'мы работали' },
            { sr: 'vi ste radili', ru: 'вы работали' },
            { sr: 'oni su radili', ru: 'они работали' },
            { sr: 'mi smo gledali', ru: 'мы смотрели' },
          ] },
          { type: 'build', ru: 'Мы смотрели фильм.', sr: 'Mi smo gledali film.', extra: ['gledao', 'filmovi'] },
          { type: 'transform', sr: 'Mi smo radili.', ru: 'Мы работали.', instruction: 'Сделайте «они работали»', options: ['Oni su radili.', 'Oni su radio.', 'Oni smo radili.'], answer: 0 },
        ],
      },
      {
        id: 's3u1l4',
        titleRu: 'Perfekt с возвратными: ja sam se umorio',
        titleSr: 'Perfekt: povratni',
        insight:
          'С возвратными глаголами порядок такой: jesam + se + причастие: ja sam se umorio (я устал). «se» встаёт между вспомогательным и причастием — запомни этот клин.',
        exercises: [
          { type: 'choice', prompt: 'Я устал (муж.)', promptLang: 'ru', options: ['Ja sam se umorio', 'Ja sam umorio se', 'Ja se sam umorio', 'Ja sam umorio'], answer: 0 },
          { type: 'blank', ru: 'Я устала (жен.).', before: 'Ja sam se ', after: '.', answer: 'umorila', options: ['umorio', 'umorila', 'umorili'] },
          { type: 'match', pairs: [
            { sr: 'ja sam se umorio', ru: 'я устал (муж.)' },
            { sr: 'ja sam se umorila', ru: 'я устала (жен.)' },
            { sr: 'zvali smo se', ru: 'мы звонили друг другу' },
            { sr: 'on se zvao', ru: 'его звали... (он назывался)' },
          ] },
          { type: 'build', ru: 'Мы встретились.', sr: 'Mi smo se sreli.', extra: ['se', 'radio'] },
          { type: 'transform', sr: 'Ja sam se umorio.', ru: 'Я устал (муж.).', instruction: 'Сделайте «я устала»', options: ['Ja sam se umorila.', 'Ja sam umorila se.', 'Ja sam se umorio.'], answer: 0 },
        ],
      },
      {
        id: 's3u1l5',
        titleRu: 'Futur I: ja ću čitati',
        titleSr: 'Futur I',
        insight:
          'Будущее: ću + инфинитив — ja ću čitati (я буду читать). «Ću» — укороченное «hoću»: будущее выросло из «хочу». Можно и слитно: čitaću. Русское «буду читать» — тот же механизм!',
        exercises: [
          { type: 'choice', prompt: 'Я буду читать', promptLang: 'ru', options: ['Ja ću čitati', 'Ja sam čitao', 'Ja čitam', 'Ja neću čitati'], answer: 0 },
          { type: 'blank', ru: 'Ты будешь работать.', before: 'Ti ', after: ' raditi.', answer: 'ćeš', options: ['ću', 'ćeš', 'će'] },
          { type: 'choice', prompt: 'On će doći', promptLang: 'sr', options: ['Он придёт', 'Он пришёл', 'Он идёт', 'Я приду'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ja ću čitati', ru: 'я буду читать' },
            { sr: 'ti ćeš raditi', ru: 'ты будешь работать' },
            { sr: 'on će doći', ru: 'он придёт' },
            { sr: 'mi ćemo učiti', ru: 'мы будем учиться' },
          ] },
          { type: 'build', ru: 'Я буду работать завтра.', sr: 'Ja ću raditi sutra.', extra: ['ću', 'juče'] },
          { type: 'morpheme-build', ru: 'Я буду читать (слитно)', morphemes: ['čita', 'ću'], extra: ['ćeš', 'ćemo'], word: 'čitaću' },
        ],
      },
      {
        id: 's3u1l6',
        titleRu: 'Futur: вопрос и отрицание',
        titleSr: 'Futur: pitanje i negacija',
        insight:
          'Вопрос в будущем: Da li ćeš čitati? или Čitaćeš li? Отрицание: neću + инфинитив (ja neću raditi). Внимание: «ću» отдельно пишется только перед инфинитивом, при da-li остаётся отдельным.',
        exercises: [
          { type: 'transform', sr: 'Ja ću čitati.', ru: 'Я буду читать.', instruction: 'Сделайте отрицание', options: ['Ja neću čitati.', 'Ja ne ću čitati.', 'Ja ću ne čitati.'], answer: 0 },
          { type: 'transform', sr: 'Ti ćeš doći.', ru: 'Ты придёшь.', instruction: 'Сделайте вопрос', options: ['Da li ćeš doći?', 'Li ćeš doći?', 'Ćeš da li doći?'], answer: 0 },
          { type: 'blank', ru: 'Она не будет работать.', before: 'Ona ', after: ' raditi.', answer: 'neće', options: ['će', 'neće', 'neće li'] },
          { type: 'choice', prompt: 'Da li ćeš učiti?', promptLang: 'sr', options: ['Ты будешь учиться?', 'Ты не будешь учиться', 'Я буду учиться?', 'Он будет учиться?'], answer: 0 },
          { type: 'build', ru: 'Мы не будем идти.', sr: 'Mi nećemo ići.', extra: ['ćemo', 'doći'] },
          { type: 'match', pairs: [
            { sr: 'neću', ru: 'я не буду' },
            { sr: 'nećeš', ru: 'ты не будешь' },
            { sr: 'neće', ru: 'он/она не будет' },
            { sr: 'nećemo', ru: 'мы не будем' },
          ] },
        ],
      },
      {
        id: 's3u1l7',
        titleRu: 'Perfekt или prezent: выбор времени',
        titleSr: 'Perfekt ili prezent',
        insight:
          'Правило простое: действие закончено → perfekt (juče sam čitao — вчера читал); идёт сейчас → prezent (čitam sada — читаю сейчас). Маркеры времени решают: juče/danas/sutra.',
        exercises: [
          { type: 'choice', prompt: '«Вчера я читал»', promptLang: 'ru', options: ['Juče sam čitao', 'Juče čitam', 'Sutra sam čitao', 'Sada čitam'], answer: 0 },
          { type: 'choice', prompt: '«Сейчас я читаю»', promptLang: 'ru', options: ['Sada čitam', 'Sada sam čitao', 'Juče čitam', 'Sutra ću čitati'], answer: 0 },
          { type: 'blank', ru: 'Завтра я буду читать.', before: 'Sutra ', after: ' čitati.', answer: 'ću', options: ['sam', 'ću', 'čitam'] },
          { type: 'match', pairs: [
            { sr: 'juče', ru: 'вчера' },
            { sr: 'danas', ru: 'сегодня' },
            { sr: 'sutra', ru: 'завтра' },
            { sr: 'sada', ru: 'сейчас' },
          ] },
          { type: 'build', ru: 'Вчера я работал.', sr: 'Juče sam radio.', extra: ['sutra', 'ću'] },
          { type: 'transform', sr: 'Ja čitam knjigu.', ru: 'Я читаю книгу.', instruction: 'Сделайте «вчера я читал»', options: ['Juče sam čitao knjigu.', 'Sutra ću čitati knjigu.', 'Juče čitam knjigu.'], answer: 0 },
        ],
      },
      {
        id: 's3u1l8',
        titleRu: 'Futur: da + prezent',
        titleSr: 'Futur: da + prezent',
        insight:
          'Второй способ будущего: «ću da + prezent»: Ja ću da čitam = Ja ću čitati. Оба стиля нормальны, но в повседневной речи чаще звучит «ćeš da čitaš». Знаешь — понимай оба.',
        exercises: [
          { type: 'choice', prompt: 'Я буду читать (вариант с da)', promptLang: 'ru', options: ['Ja ću da čitam', 'Ja ću da čitaš', 'Ja sam da čitao', 'Ja čitam da'], answer: 0 },
          { type: 'blank', ru: 'Ты будешь работать.', before: 'Ti ćeš ', after: ' radiš.', answer: 'da', options: ['da', 'li', 'ne'] },
          { type: 'choice', prompt: 'On će da dođe', promptLang: 'sr', options: ['Он придёт', 'Он пришёл', 'Он не придёт', 'Я приду'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ću da čitam', ru: 'буду читать' },
            { sr: 'ćeš da radiš', ru: 'будешь работать' },
            { sr: 'će da dođe', ru: 'придёт' },
            { sr: 'ćemo da učimo', ru: 'будем учиться' },
          ] },
          { type: 'build', ru: 'Я буду учить сербский.', sr: 'Ja ću da učim srpski.', extra: ['ću', 'učiš'] },
          { type: 'minimal-pair', ru: 'Она будет читать', options: ['Ona će da čita', 'Ona će da čitam'], answer: 0 },
        ],
      },
      {
        id: 's3u1l9',
        titleRu: 'Причастие от спряжений: -ao/-io/-eo',
        titleSr: 'Glagolski prilog: tri tipa',
        insight:
          'Причастие наследует спряжение: čitati → čitao (a), učiti → učio (i), jesti → jeo (e). Одна тематическая гласная — и в презенте, и в причастии: čitam/čitao, učim/učio, jedem/jeo.',
        exercises: [
          { type: 'choice', prompt: 'Причастие от «učiti»', promptLang: 'ru', options: ['učio', 'učao', 'učeo'], answer: 0 },
          { type: 'choice', prompt: 'Причастие от «jesti»', promptLang: 'ru', options: ['jeo', 'jao', 'jio'], answer: 0 },
          { type: 'blank', ru: 'Я учил (муж.).', before: 'Ja sam ', after: ' srpski.', answer: 'učio', options: ['učao', 'učio', 'učeo'] },
          { type: 'match', pairs: [
            { sr: 'čitao', ru: 'читал (a)' },
            { sr: 'učio', ru: 'учил (i)' },
            { sr: 'jeo', ru: 'ел (e)' },
            { sr: 'pio', ru: 'пил (i)' },
          ] },
          { type: 'build', ru: 'Я учил сербский.', sr: 'Ja sam učio srpski.', extra: ['učao', 'jeo'] },
          { type: 'minimal-pair', ru: 'Я ел хлеб', options: ['Ja sam jeo hleb', 'Ja sam jao hleb'], answer: 0 },
        ],
      },
      {
        id: 's3u1l10',
        titleRu: 'Futur: сразу тренировка',
        titleSr: 'Futur: vežba',
        insight:
          'Собери будущее вместе: ću/ćeš/će + инфинитив, вопрос через da li, отрицание через neću. А «ćeš li?» — разговорный короткий вопрос.',
        exercises: [
          { type: 'choice', prompt: 'Они будут учиться', promptLang: 'ru', options: ['Oni će učiti', 'Oni su učili', 'Oni uče', 'Oni neće učiti'], answer: 0 },
          { type: 'blank', ru: 'Вы будете читать.', before: 'Vi ', after: ' čitati.', answer: 'ćete', options: ['ću', 'ćete', 'će'] },
          { type: 'transform', sr: 'Oni će doći.', ru: 'Они придут.', instruction: 'Сделайте вопрос', options: ['Da li će doći?', 'Li će doći?', 'Će da li doći?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ću', ru: 'я (будущ.)' },
            { sr: 'ćeš', ru: 'ты (будущ.)' },
            { sr: 'će', ru: 'он/она (будущ.)' },
            { sr: 'ćemo', ru: 'мы (будущ.)' },
          ] },
          { type: 'build', ru: 'Они не будут работать.', sr: 'Oni neće raditi.', extra: ['će', 'učiti'] },
          { type: 'minimal-pair', ru: 'Ты будешь идти', options: ['Ti ćeš ići', 'Ti će ići'], answer: 0 },
        ],
      },
      {
        id: 's3u1l11',
        titleRu: 'Рассказ о прошлом: хронология',
        titleSr: 'Priča o prošlosti',
        insight:
          'Цепочка событий в прошлом: najpre (сначала) → zatim (затем) → na kraju (в конце). Каждое действие — perfekt: Najpre sam se umorio, zatim sam pio vodu, na kraju sam spavao.',
        exercises: [
          { type: 'choice', prompt: 'Сначала / затем / в конце', promptLang: 'ru', options: ['najpre / zatim / na kraju', 'prvo / posle / kraj', 'najpre / sutra / juče'], answer: 0 },
          { type: 'blank', ru: 'Сначала я поел.', before: 'Najpre sam ', after: '.', answer: 'jeo', options: ['jeo', 'jede', 'ćeš jesti'] },
          { type: 'match', pairs: [
            { sr: 'najpre', ru: 'сначала' },
            { sr: 'zatim', ru: 'затем' },
            { sr: 'na kraju', ru: 'в конце' },
            { sr: 'posle', ru: 'после' },
          ] },
          { type: 'build', ru: 'Затем я пил воду.', sr: 'Zatim sam pio vodu.', extra: ['najpre', 'ću'] },
          { type: 'transform', sr: 'Najpre sam se umorio.', ru: 'Сначала я устал.', instruction: 'Сделайте «затем я пил воду»', options: ['Zatim sam pio vodu.', 'Najpre sam pio vodu.', 'Zatim ću piti vodu.'], answer: 0 },
          { type: 'choice', prompt: 'Na kraju sam spavao', promptLang: 'sr', options: ['В конце я спал', 'Сначала я спал', 'Затем я спал', 'Я не спал'], answer: 0 },
        ],
      },
      {
        id: 's3u1l12',
        titleRu: 'Perfekt и futur: практика',
        titleSr: 'Perfekt i futur: vežba',
        insight:
          'Сверка двух осей: прошлое (jesam + причастие) и будущее (ću + инфинитив). Середина — настоящее. Одна ось времени, три точки.',
        exercises: [
          { type: 'choice', prompt: '«Я буду работать» и «я работал»', promptLang: 'ru', options: ['ću raditi / sam radio', 'sam radio / ću raditi', 'radim / radio'], answer: 0 },
          { type: 'blank', ru: 'Она будет учиться.', before: 'Ona ', after: ' učiti.', answer: 'će', options: ['će', 'je', 'sam'] },
          { type: 'blank', ru: 'Мы смотрели фильм.', before: 'Mi smo ', after: ' film.', answer: 'gledali', options: ['gledao', 'gledali', 'ćemo gledati'] },
          { type: 'match', pairs: [
            { sr: 'sam radio', ru: 'я работал' },
            { sr: 'ću raditi', ru: 'я буду работать' },
            { sr: 'smo učili', ru: 'мы учили' },
            { sr: 'će učiti', ru: 'он/она будет учиться' },
          ] },
          { type: 'build', ru: 'Завтра она придёт.', sr: 'Sutra će doći.', extra: ['sutra', 'je'] },
          { type: 'transform', sr: 'Ja sam čitao.', ru: 'Я читал.', instruction: 'Сделайте «я буду читать»', options: ['Ja ću čitati.', 'Ja sam čitao.', 'Ja čitam.'], answer: 0 },
        ],
      },
      {
        id: 's3u1l13',
        titleRu: 'Вид: pisati / napisati',
        titleSr: 'Vid glagola',
        insight:
          'Видовая пара: несовершенный вид (писать — процесс) → совершенный (написать — результат): pisati / napisati. Приставка na- делает результат. Вид — главная сербская «прошивка», как в русском!',
        exercises: [
          { type: 'choice', prompt: '«Писать» (процесс)', promptLang: 'ru', options: ['pisati', 'napisati', 'pisaću'], answer: 0 },
          { type: 'choice', prompt: '«Написать» (результат)', promptLang: 'ru', options: ['napisati', 'pisati', 'pisan'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pisati', ru: 'писать (несов.)' },
            { sr: 'napisati', ru: 'написать (сов.)' },
            { sr: 'čitati', ru: 'читать (несов.)' },
            { sr: 'pročitati', ru: 'прочитать (сов.)' },
          ] },
          { type: 'blank', ru: 'Я написал письмо.', before: 'Ja sam ', after: ' pismo.', answer: 'napisao', options: ['pisao', 'napisao', 'pišem'] },
          { type: 'transform', sr: 'Ja pišem pismo.', ru: 'Я пишу письмо.', instruction: 'Сделайте «я написал письмо»', options: ['Ja sam napisao pismo.', 'Ja sam pisao pismo.', 'Ja ću pisati pismo.'], answer: 0 },
          { type: 'minimal-pair', ru: 'Я прочитал книгу', options: ['Ja sam pročitao knjigu', 'Ja sam čitao knjigu'], answer: 0 },
        ],
      },
      {
        id: 's3u1l14',
        titleSr: 'Vid: prefiksi',
        titleRu: 'Вид: приставки na-, pro-, po-',
        insight:
          'Приставки делают вид совершенным: na- (napisati), pro- (pročitati), po- (početi? нет — početi уже сов.). Осторожно: po- часто даёт «начать/немного»: popisati — писать немного. Учим пары наизусть.',
        exercises: [
          { type: 'choice', prompt: 'Совершенный вид от «čitati»', promptLang: 'ru', options: ['pročitati', 'načitati', 'počitati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'na-', ru: 'написать (результат)' },
            { sr: 'pro-', ru: 'прочитать (результат)' },
            { sr: 'pisati', ru: 'писать (несов.)' },
            { sr: 'napisao', ru: 'написал (perfekt)' },
          ] },
          { type: 'choice', prompt: 'Ja sam pročitao knjigu', promptLang: 'sr', options: ['Я прочитал книгу', 'Я читал книгу', 'Я буду читать книгу', 'Я пишу книгу'], answer: 0 },
          { type: 'blank', ru: 'Она написала письмо.', before: 'Ona je ', after: ' pismo.', answer: 'napisala', options: ['pisala', 'napisala', 'napisao'] },
          { type: 'morpheme-build', ru: 'Написать', morphemes: ['na', 'pisati'], extra: ['pro', 'po'], word: 'napisati' },
          { type: 'transform', sr: 'Ja sam čitao knjigu.', ru: 'Я читал книгу.', instruction: 'Сделайте «я прочитал книгу» (результат)', options: ['Ja sam pročitao knjigu.', 'Ja sam čitao knjigu.', 'Ja sam načitao knjigu.'], answer: 0 },
        ],
      },
      {
        id: 's3u1l15',
        titleRu: 'Imperativ: idi, čitaj',
        titleSr: 'Imperativ',
        insight:
          'Повелительное наклонение: čitaj! (читай!), idi! (иди!), dođi! (приди!). Форма — от основы презента: čita-š → čitaj. У a-спряжения -aj, у i/e — -i/-j: uči!, jedi!',
        exercises: [
          { type: 'choice', prompt: '«Читай!»', promptLang: 'ru', options: ['Čitaj!', 'Čita!', 'Čitam!', 'Čitajte!'], answer: 0 },
          { type: 'choice', prompt: '«Иди!»', promptLang: 'ru', options: ['Idi!', 'Ide!', 'Idem!', 'Iđi!'], answer: 0 },
          { type: 'blank', ru: 'Приди сюда!', before: '', after: ' ovde!', answer: 'Dođi', options: ['Dođi', 'Doći', 'Dolazi'] },
          { type: 'match', pairs: [
            { sr: 'čitaj!', ru: 'читай!' },
            { sr: 'idi!', ru: 'иди!' },
            { sr: 'dođi!', ru: 'приди!' },
            { sr: 'uči!', ru: 'учи!' },
          ] },
          { type: 'build', ru: 'Читай книгу!', sr: 'Čitaj knjigu!', extra: ['čita', 'knjiga'] },
          { type: 'morpheme-build', ru: 'Читай!', morphemes: ['čit', 'aj'], extra: ['a', 'am'], word: 'čitaj' },
        ],
      },
      {
        id: 's3u1l16',
        titleRu: 'Imperativ: множественное число -te',
        titleSr: 'Imperativ: množina',
        insight:
          'К вам (мн.ч. и вежливо) — форма с -te: čitajte!, idite!, dođite!. Это тот же императив + te, как русское «читайте!».',
        exercises: [
          { type: 'choice', prompt: '«Читайте!» (вежливо)', promptLang: 'ru', options: ['Čitajte!', 'Čitaj!', 'Čita!', 'Čitamo!'], answer: 0 },
          { type: 'blank', ru: 'Идите!', before: '', after: '!', answer: 'Idite', options: ['Idi', 'Idite', 'Ide'] },
          { type: 'choice', prompt: 'Dođite ovde!', promptLang: 'sr', options: ['Придите сюда!', 'Приди сюда!', 'Я приду сюда', 'Мы придём сюда'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitajte!', ru: 'читайте!' },
            { sr: 'idite!', ru: 'идите!' },
            { sr: 'dođite!', ru: 'придите!' },
            { sr: 'učite!', ru: 'учите!' },
          ] },
          { type: 'transform', sr: 'Čitaj!', ru: 'Читай!', instruction: 'Сделайте вежливую форму', options: ['Čitajte!', 'Čitaj!', 'Čitajmo!'], answer: 0 },
          { type: 'build', ru: 'Придите завтра!', sr: 'Dođite sutra!', extra: ['dođi', 'juče'] },
        ],
      },
      {
        id: 's3u1l17',
        titleRu: 'Отрицательный императив: ne čitaj',
        titleSr: 'Negativni imperativ',
        insight:
          'Отрицательный императив: ne + императив: ne čitaj! (не читай!), ne idi! (не иди!), ne dolazi! (не приходи!). Как в русском: «не читай!».',
        exercises: [
          { type: 'choice', prompt: '«Не читай!»', promptLang: 'ru', options: ['Ne čitaj!', 'Nemoj čitati!', 'Ne čitajte!', 'Ne čita!'], answer: 0 },
          { type: 'blank', ru: 'Не иди!', before: '', after: ' idi!', answer: 'Ne', options: ['Ne', 'Ni', 'Da'] },
          { type: 'choice', prompt: 'Ne dolazi kasno!', promptLang: 'sr', options: ['Не приходи поздно!', 'Не придёшь поздно', 'Приходи поздно!', 'Не пришёл поздно'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ne čitaj!', ru: 'не читай!' },
            { sr: 'ne idi!', ru: 'не иди!' },
            { sr: 'ne dolazi!', ru: 'не приходи!' },
            { sr: 'nemoj!', ru: 'не надо!' },
          ] },
          { type: 'transform', sr: 'Čitaj!', ru: 'Читай!', instruction: 'Сделайте отрицание', options: ['Ne čitaj!', 'Ne čitajte!', 'Ni čitaj!'], answer: 0 },
          { type: 'build', ru: 'Не опаздывай!', sr: 'Ne kasni!', extra: ['kasni', 'kasnio'] },
        ],
      },
      {
        id: 's3u1l18',
        titleRu: '«Nemoj»: не надо / не смей',
        titleSr: 'Nemoj',
        insight:
          'Мягкое запрещение: nemoj + инфинитив: nemoj da čitaš / nemoj čitati (не читай, не надо). «Nemoj» — отрицательная форма moći в повелительном. Вежливее, чем «ne čitaj».',
        exercises: [
          { type: 'choice', prompt: '«Не надо читать»', promptLang: 'ru', options: ['Nemoj da čitaš', 'Ne čitaj', 'Neću čitati', 'Nemoj čitao'], answer: 0 },
          { type: 'blank', ru: 'Не надо идти.', before: 'Nemoj ', after: ' ići.', answer: 'da', options: ['da', 'li', 'ne'] },
          { type: 'choice', prompt: 'Nemojte da kasnite!', promptLang: 'sr', options: ['Не опаздывайте!', 'Не опаздывай!', 'Вы опоздали', 'Я не опоздаю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nemoj', ru: 'не надо (ты)' },
            { sr: 'nemojte', ru: 'не надо (вы)' },
            { sr: 'nemoj da ideš', ru: 'не надо идти' },
            { sr: 'nemoj da kasniš', ru: 'не опаздывай' },
          ] },
          { type: 'transform', sr: 'Nemoj da čitaš.', ru: 'Не надо читать.', instruction: 'Сделайте вежливую форму', options: ['Nemojte da čitate.', 'Nemoj da čitajte.', 'Nemojte čitajte.'], answer: 0 },
          { type: 'build', ru: 'Не надо опаздывать.', sr: 'Nemoj da kasniš.', extra: ['nemojte', 'kasniš'] },
        ],
      },
      {
        id: 's3u1l19',
        titleRu: 'Вид в императиве: sedi / sedni',
        titleSr: 'Vid u imperativu',
        insight:
          'Императив тоже знает вид: sedi! (сиди — процесс), sedni! (сядь — мгновенный результат). Сербский различает «сидеть» и «садиться» одной парой: sedeti / sednuti.',
        exercises: [
          { type: 'choice', prompt: '«Сядь!» (мгновенно)', promptLang: 'ru', options: ['Sedni!', 'Sedi!', 'Sede!', 'Sedimo!'], answer: 0 },
          { type: 'choice', prompt: '«Сиди!» (процесс)', promptLang: 'ru', options: ['Sedi!', 'Sedni!', 'Sedio!', 'Sedite!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sedeti', ru: 'сидеть (несов.)' },
            { sr: 'sednuti', ru: 'сесть (сов.)' },
            { sr: 'sedi!', ru: 'сиди!' },
            { sr: 'sedni!', ru: 'сядь!' },
          ] },
          { type: 'build', ru: 'Сядь сюда!', sr: 'Sedni ovde!', extra: ['sedi', 'tamo'] },
          { type: 'transform', sr: 'Sedi tamo!', ru: 'Сиди там!', instruction: 'Сделайте «сядь сюда»', options: ['Sedni ovde!', 'Sedi ovde!', 'Sedni tamo!'], answer: 0 },
          { type: 'choice', prompt: 'Сербский различает…', promptLang: 'ru', options: ['процесс и результат даже в императиве', 'только процесс', 'только результат'], answer: 0 },
        ],
      },
      {
        id: 's3u1l20',
        titleRu: 'Глаголы движения: ići, dolaziti',
        titleSr: 'Glagoli kretanja',
        insight:
          'Пары движения: ići (идти) / dolaziti (приходить), ići peške (идти пешком). Важно: «ići» — идти туда, «dolaziti» — приходить сюда. Как русское «пойти/прийти».',
        exercises: [
          { type: 'choice', prompt: '«Идти»', promptLang: 'ru', options: ['ići', 'dolaziti', 'ići peške'], answer: 0 },
          { type: 'choice', prompt: '«Приходить»', promptLang: 'ru', options: ['dolaziti', 'ići', 'stizati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ići', ru: 'идти (туда)' },
            { sr: 'dolaziti', ru: 'приходить (сюда)' },
            { sr: 'ići peške', ru: 'идти пешком' },
            { sr: 'stizati', ru: 'прибывать' },
          ] },
          { type: 'blank', ru: 'Я иду пешком.', before: 'Idem ', after: '.', answer: 'peške', options: ['peške', 'pešak', 'peske'] },
          { type: 'build', ru: 'Он идёт пешком.', sr: 'On ide peške.', extra: ['dolazi', 'autom'] },
          { type: 'choice', prompt: 'Dolaziš li sutra?', promptLang: 'sr', options: ['Ты придёшь завтра?', 'Ты идёшь завтра?', 'Ты пришёл завтра?', 'Ты будешь завтра?'], answer: 0 },
        ],
      },
      {
        id: 's3u1l21',
        titleRu: 'Вид в прошлом: radio / uradio',
        titleSr: 'Vid u prošlosti',
        insight:
          'Perfekt тоже различает вид: radio sam (я работал — процесс) vs uradio sam (я сделал — результат). Совершенный вид в прошлом = законченное действие. «Jesam li uradio?» — сделал ли я?',
        exercises: [
          { type: 'choice', prompt: '«Я сделал» (результат)', promptLang: 'ru', options: ['Ja sam uradio', 'Ja sam radio', 'Ja radim', 'Ja ću raditi'], answer: 0 },
          { type: 'choice', prompt: '«Я работал» (процесс)', promptLang: 'ru', options: ['Ja sam radio', 'Ja sam uradio', 'Ja ću raditi', 'Ja radim'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'radio sam', ru: 'я работал (процесс)' },
            { sr: 'uradio sam', ru: 'я сделал (результат)' },
            { sr: 'pisao sam', ru: 'я писал' },
            { sr: 'napisao sam', ru: 'я написал' },
          ] },
          { type: 'build', ru: 'Я сделал домашнее задание.', sr: 'Uradio sam domaći zadatak.', extra: ['radio', 'knjigu'] },
          { type: 'transform', sr: 'Ja sam pisao pismo.', ru: 'Я писал письмо.', instruction: 'Сделайте «я написал письмо»', options: ['Ja sam napisao pismo.', 'Ja sam pisao pismo.', 'Ja sam uradio pismo.'], answer: 0 },
          { type: 'choice', prompt: 'Jesam li uradio?', promptLang: 'sr', options: ['Сделал ли я?', 'Делаю ли я?', 'Буду ли я делать?', 'Я сделал?'], answer: 0 },
        ],
      },
      {
        id: 's3u1l22',
        titleRu: 'Вид в будущем: čitaću / pročitaću',
        titleSr: 'Vid u budućnosti',
        insight:
          'И будущее различает вид: čitaću (буду читать — процесс) vs pročitaću (прочитаю — результат). «Pročitaću knjigu do sutra» — прочитаю книгу к завтрашнему.',
        exercises: [
          { type: 'choice', prompt: '«Я прочитаю» (результат)', promptLang: 'ru', options: ['Ja ću pročitati', 'Ja ću čitati', 'Ja sam pročitao', 'Ja čitam'], answer: 0 },
          { type: 'choice', prompt: '«Ja ću pročitati knjigu do sutra»', promptLang: 'sr', options: ['Я прочитаю книгу к завтрашнему', 'Я буду читать книгу завтра', 'Я прочитал книгу вчера', 'Я читаю книгу сейчас'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitaću', ru: 'буду читать (процесс)' },
            { sr: 'pročitaću', ru: 'прочитаю (результат)' },
            { sr: 'pisaću', ru: 'буду писать' },
            { sr: 'napišaću', ru: 'напишу' },
          ] },
          { type: 'build', ru: 'Я напишу письмо завтра.', sr: 'Ja ću napisati pismo sutra.', extra: ['pisati', 'juče'] },
          { type: 'transform', sr: 'Ja ću čitati knjigu.', ru: 'Я буду читать книгу.', instruction: 'Сделайте «я прочитаю книгу»', options: ['Ja ću pročitati knjigu.', 'Ja sam pročitao knjigu.', 'Ja sam čitao knjigu.'], answer: 0 },
          { type: 'minimal-pair', ru: 'Я сделаю', options: ['Ja ću uraditi', 'Ja ću raditi'], answer: 0 },
        ],
      },
      {
        id: 's3u1l23',
        titleRu: 'Длительное прошлое: аорист и impf',
        titleSr: 'Aorist i imperfect',
        insight:
          'Аорист — книжное прошедшее для завершённого действия (ja rekoh — я сказал), имперфект — для длительного или повторяющегося (ja čitah — я читал). В разговорной речи оба уступили перфекту; знать их нужно, чтобы понимать литературу.',
        exercises: [
          { type: 'choice', prompt: 'Какое прошедшее время основное в речи?', promptLang: 'ru', options: ['perfekt (ja sam čitao)', 'аорист (ja rekoh)', 'имперфект (ja čitah)'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ja sam čitao', ru: 'perfekt (разговорн.)' },
            { sr: 'ja rekoh', ru: 'аорист (лит.)' },
            { sr: 'ja čitah', ru: 'имперфект (лит.)' },
            { sr: 'ja sam pisao', ru: 'я писал (perfekt)' },
          ] },
          { type: 'choice', prompt: '«Ja rekoh» — это…', promptLang: 'ru', options: ['аорист (литературное)', 'perfekt (разговорное)', 'будущее время'], answer: 0 },
          { type: 'choice', prompt: '«Ja čitah» — это…', promptLang: 'ru', options: ['имперфект (литературное)', 'perfekt (разговорное)', 'аорист (литературное)'], answer: 0 },
          { type: 'build', ru: 'Я читал книгу.', sr: 'Ja sam čitao knjigu.', extra: ['čitah', 'ću'] },
        ],
      },
      {
        id: 's3u1l24',
        titleRu: 'Perfekt: рассказ о выходных',
        titleSr: 'Priča o vikendu',
        insight:
          'Собираем рассказ: subotom sam se umorio (в субботу я устал), zatim sam gledao film (затем смотрел фильм), a u nedelju sam spavao (а в воскресенье спал). Perfekt + маркеры дней = готовая история.',
        exercises: [
          { type: 'choice', prompt: '«В субботу»', promptLang: 'ru', options: ['subotom', 'u nedelju', 'u petak'], answer: 0 },
          { type: 'blank', ru: 'В субботу я устал.', before: 'Subotom sam se ', after: '.', answer: 'umorio', options: ['umorio', 'umaram', 'će se umoriti'] },
          { type: 'match', pairs: [
            { sr: 'subotom', ru: 'в субботу' },
            { sr: 'u nedelju', ru: 'в воскресенье' },
            { sr: 'u petak', ru: 'в пятницу' },
            { sr: 'vikend', ru: 'выходные' },
          ] },
          { type: 'build', ru: 'В воскресенье я спал.', sr: 'U nedelju sam spavao.', extra: ['spavam', 'subotom'] },
          { type: 'transform', sr: 'Gledam film.', ru: 'Я смотрю фильм.', instruction: 'Сделайте «я смотрел фильм»', options: ['Gledao sam film.', 'Gledaću film.', 'Ja film gledam.'], answer: 0 },
          { type: 'choice', prompt: 'U nedelju sam spavao', promptLang: 'sr', options: ['В воскресенье я спал', 'В субботу я спал', 'Я буду спать', 'Я сплю сейчас'], answer: 0 },
        ],
      },
      {
        id: 's3u1l25',
        titleRu: 'Время и вид: практика',
        titleSr: 'Vreme i vid: vežba',
        insight:
          'Итог модуля: одна ось времени (прошлое/настоящее/будущее) + одна ось вида (процесс/результат). Восемь клеток — и любой сербский глагол в твоей власти.',
        exercises: [
          { type: 'choice', prompt: '«Я сделал» vs «я работал»', promptLang: 'ru', options: ['uradio sam / radio sam', 'radio sam / uradio sam', 'uradiću / radio sam'], answer: 0 },
          { type: 'blank', ru: 'Я буду читать книгу.', before: 'Ja ', after: ' čitati knjigu.', answer: 'ću', options: ['ću', 'sam', 'čitam'] },
          { type: 'blank', ru: 'Она написала письмо.', before: 'Ona je ', after: ' pismo.', answer: 'napisala', options: ['pisala', 'napisala', 'piše'] },
          { type: 'transform', sr: 'Čitaj knjigu!', ru: 'Читай книгу!', instruction: 'Сделайте «прочитай книгу!» (результат)', options: ['Pročitaj knjigu!', 'Čitaj knjigu!', 'Ne čitaj knjigu!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'radio sam', ru: 'я работал (процесс)' },
            { sr: 'uradio sam', ru: 'я сделал (результат)' },
            { sr: 'ću raditi', ru: 'буду работать' },
            { sr: 'uradi!', ru: 'сделай!' },
          ] },
          { type: 'build', ru: 'Не надо опаздывать!', sr: 'Nemoj da kasniš!', extra: ['kasni', 'nemojte'] },
          { type: 'minimal-pair', ru: 'Я прочитаю книгу', options: ['Ja ću pročitati knjigu', 'Ja ću čitati knjigu'], answer: 0 },
        ],
      },
    ],
  },
];
