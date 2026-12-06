import type { Theme } from '../types';

// Section 6 — Модуль 7 (B2): «Два стандарта, словообразование и стили».
// Ось: ekavica/ijekavica (система соответствий), tvorba reči (приставки,
// суффиксы, чередования), registri (разговорный/нейтральный/формальный),
// фразеологизмы и беглость B2.
// Идентификаторы уроков сохранены (s6u1l1..l52).

export const section6Units: Theme[] = [
  {
    id: 's6u1',
    titleRu: 'Два стандарта: ekavica и ijekavica',
    titleSr: 'Dva standarda',
    icon: 'Languages',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Два стандарта одного языка',
        paragraphs: [
          'Сербский существует в двух равноправных стандартах: ekavica (Сербия) и ijekavica (Хорватия, Босния и Герцеговина, Черногория). Различие — в судьбе праславянского ятя: ekavica даёт «e», ijekavica — «ije» (долгое) или «je» (краткое).',
          'Грамматика, лексика и письменность (латиница/кириллица) — общие. Знание соответствий позволяет читать оба стандарта без словаря: mleko = mlijeko, dete = dijete, reč = riječ.',
        ],
        examples: [
          { sr: 'mleko — mlijeko', ru: 'молоко (эк. — иjek.)' },
          { sr: 'dete — dijete', ru: 'ребёнок' },
          { sr: 'reč — riječ', ru: 'слово' },
        ],
      },
      {
        heading: 'Система соответствий',
        paragraphs: [
          'Долгое je → ije: vreme → vrijeme, leto → ljeto, sneg → snijeg, beo → bijel, ceo → cijeli. Краткое je → je: verovati → vjerovati.',
          'Наречия на -de: ovde → ovdje, gde → gdje, nekde → negdje. Глаголы: videti → vidjeti, razumeti → razumjeti (но настоящее время совпадает: vidim = vidim!).',
          'Многие слова не меняются: dan, meso, voda, grad, pet, tek, krevet. Нельзя «переводить» механически: hleb → hljeb, но vetar → vetar.',
        ],
        examples: [
          { sr: 'vreme — vrijeme', ru: 'время' },
          { sr: 'ovde — ovdje', ru: 'здесь' },
          { sr: 'videti — vidjeti', ru: 'видеть' },
        ],
      },
    ],
    lessons: [
      {
        id: 's6u1l1',
        titleRu: 'Два стандарта: ekavica и ijekavica',
        titleSr: 'Ekavica i ijekavica',
        insight:
          'Ekavica и ijekavica — не диалекты, а два равноправных стандарта одного языка. Отличие восходит к праславянскому ятя: в Сербии оно дало «e» (mleko), в Хорватии и Боснии — «ije» (mlijeko). Грамматика и письменность общие.',
        exercises: [
          { type: 'choice', prompt: 'На каком стандарте говорят в Сербии?', promptLang: 'ru', options: ['Ekavica', 'Ijekavica', 'Kajkavica', 'Čakavica'], answer: 0 },
          { type: 'choice', prompt: 'Ijekavica je standard u...', promptLang: 'sr', options: ['Hrvatskoj i Bosni', 'samo u Srbiji', 'Bugarskoj', 'samo u Crnoj Gori'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ekavica', ru: 'стандарт Сербии' },
            { sr: 'ijekavica', ru: 'стандарт Хорватии и Боснии' },
            { sr: 'standard', ru: 'стандарт' },
            { sr: 'dijalekt', ru: 'диалект' },
            { sr: 'pravopis', ru: 'правописание' },
          ] },
          { type: 'build', ru: 'Сербский имеет два стандарта.', sr: 'Srpski ima dva standarda.', extra: ['ijekavica', 'ekavicu'] },
          { type: 'blank', ru: 'В Хорватии говорят на иjekavica.', before: 'U Hrvatskoj se govori ', after: '.', answer: 'ijekavica', options: ['ijekavica', 'ekavica', 'kajkavica'] },
          { type: 'choice', prompt: 'Isti jezik, drugačiji standard', promptLang: 'sr', options: ['Тот же язык, другой стандарт', 'Другой язык, тот же стандарт', 'Тот же диалект, другой язык', 'Другой язык и другой стандарт'], answer: 0 },
        ],
      },
      {
        id: 's6u1l2',
        titleRu: 'Долгое je → ije: mleko/mlijeko',
        titleSr: 'Mleko ili mlijeko?',
        insight:
          'Главное соответствие: сербское «e» из праславянского ятя = хорватское «ije»: mleko → mlijeko, dete → dijete, vreme → vrijeme. Увидев «ije» в слове, мысленно замените на «e» — и слово станет знакомым.',
        exercises: [
          { type: 'choice', prompt: 'mleko (на ijekavica)', promptLang: 'ru', options: ['mlijeko', 'mleko', 'mlieko', 'mljeko'], answer: 0 },
          { type: 'choice', prompt: 'riječ', promptLang: 'sr', options: ['речь/слово', 'река', 'вещь', 'рисунок'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mleko — mlijeko', ru: 'молоко' },
            { sr: 'dete — dijete', ru: 'ребёнок' },
            { sr: 'reč — riječ', ru: 'слово' },
            { sr: 'leto — ljeto', ru: 'лето' },
            { sr: 'vreme — vrijeme', ru: 'время' },
          ] },
          { type: 'transform', sr: 'Mleko je hladno.', ru: 'Молоко холодное.', instruction: 'Скажите то же на ijekavica', options: ['Mlijeko je hladno.', 'Mlieko je hladno.', 'Mljeko je hladno.'], answer: 0 },
          { type: 'blank', ru: 'Это моя песня.', before: 'To je moja ', after: '.', answer: 'pjesma', options: ['pjesma', 'pesma', 'pjesna'] },
          { type: 'minimal-pair', ru: 'время (ijekavica)', options: ['vrijeme', 'vreme'], answer: 0 },
        ],
      },
      {
        id: 's6u1l3',
        titleRu: 'Где je не меняется',
        titleSr: 'Kada se ne menja',
        insight:
          'Не всякое «e» — из ятя: dan, meso, voda, grad, pet, vetar одинаковы в обоих стандартах. Меняются только слова с историческим ятем, поэтому соответствия нужно узнавать, а не вычислять механически.',
        exercises: [
          { type: 'choice', prompt: 'Какое слово одинаково в обоих стандартах?', promptLang: 'ru', options: ['grad', 'mleko', 'reč', 'leto'], answer: 0 },
          { type: 'choice', prompt: 'meso (на ijekavica)', promptLang: 'ru', options: ['meso', 'mjeso', 'mieso', 'mejso'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dan', ru: 'день (одинаково)' },
            { sr: 'meso', ru: 'мясо (одинаково)' },
            { sr: 'voda', ru: 'вода (одинаково)' },
            { sr: 'pet', ru: 'пять (одинаково)' },
            { sr: 'sunce', ru: 'солнце (одинаково)' },
          ] },
          { type: 'minimal-pair', ru: 'ветер (одинаково в обоих)', options: ['vetar', 'vietar'], answer: 0 },
          { type: 'transform', sr: 'Dan je lep.', ru: 'День красивый.', instruction: 'Скажите на ijekavica', options: ['Dan je lijep.', 'Dijan je lijep.', 'Dan je lep.'], answer: 0 },
          { type: 'choice', prompt: 'leto → ?', promptLang: 'ru', options: ['ljeto', 'leto', 'lejto', 'lijeto'], answer: 0 },
        ],
      },
      {
        id: 's6u1l4',
        titleRu: 'Глаголы: videti/vidjeti',
        titleSr: 'Videti ili vidjeti',
        insight:
          'Глаголы на -eti меняются в инфинитиве: videti → vidjeti, razumeti → razumjeti. Но настоящее время совпадает: vidim = vidim, razumem → razumijem (тут меняется). Смотрите на форму, а не на правило в целом.',
        exercises: [
          { type: 'choice', prompt: 'videti (на ijekavica)', promptLang: 'ru', options: ['vidjeti', 'videti', 'vijdeti', 'viditi'], answer: 0 },
          { type: 'choice', prompt: 'razumijem', promptLang: 'sr', options: ['я понимаю', 'я видел', 'я разумный', 'я не понимаю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'videti — vidjeti', ru: 'видеть' },
            { sr: 'razumeti — razumjeti', ru: 'понимать' },
            { sr: 'doneti — donijeti', ru: 'принести' },
            { sr: 'odneti — odnijeti', ru: 'унести' },
            { sr: 'razumevati — razumijevati', ru: 'понимать (несов.)' },
          ] },
          { type: 'blank', ru: 'Я понимаю, что ты придёшь.', before: 'Ja ', after: ' da dolaziš.', answer: 'razumijem', options: ['razumijem', 'razumem', 'razumete'] },
          { type: 'minimal-pair', ru: 'видеть (ijekavica)', options: ['vidjeti', 'videti'], answer: 0 },
          { type: 'transform', sr: 'Videla sam ga.', ru: 'Я видела его.', instruction: 'Скажите на ijekavica', options: ['Vidjela sam ga.', 'Videjla sam ga.', 'Videla sam ga.'], answer: 0 },
        ],
      },
      {
        id: 's6u1l5',
        titleRu: 'Наречия: ovde/ovdje, gde/gdje',
        titleSr: 'Ovde ili ovdje',
        insight:
          'Наречия места с «де» меняются по тому же принципу: ovde → ovdje, gde → gdje, nekde → negdje. А вот sada и tuda не меняются — снова работает правило ятя, а не буква «e».',
        exercises: [
          { type: 'choice', prompt: 'ovde (на ijekavica)', promptLang: 'ru', options: ['ovdje', 'ovde', 'ovjedje', 'ovje'], answer: 0 },
          { type: 'choice', prompt: 'gdje', promptLang: 'sr', options: ['где', 'когда', 'куда', 'откуда'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ovde — ovdje', ru: 'здесь' },
            { sr: 'gde — gdje', ru: 'где' },
            { sr: 'onde — ondje', ru: 'там' },
            { sr: 'nekde — negdje', ru: 'где-то' },
            { sr: 'odavde — odavdje', ru: 'отсюда' },
          ] },
          { type: 'blank', ru: 'Где ты?', before: '', after: ' si?', answer: 'Gdje', options: ['Gdje', 'Gde', 'Gjedje'] },
          { type: 'transform', sr: 'Ovde je hladno.', ru: 'Здесь холодно.', instruction: 'Скажите на ijekavica', options: ['Ovdje je hladno.', 'Ovde je hladno.', 'Ovjedje je hladno.'], answer: 0 },
          { type: 'minimal-pair', ru: 'здесь (ijekavica)', options: ['ovdje', 'ovde'], answer: 0 },
        ],
      },
      {
        id: 's6u1l6',
        titleRu: 'Прилагательные: beo/bijel, ceo/cijeli',
        titleSr: 'Beo ili bijel',
        insight:
          'Частотные прилагательные меняются целиком: beo → bijel, bela → bijela, ceo → cijeli, cela → cijela, lep → lijep. Это те же слова — просто другой стандарт, а не другая лексика.',
        exercises: [
          { type: 'choice', prompt: 'beo (на ijekavica)', promptLang: 'ru', options: ['bijel', 'beo', 'bjel', 'beijel'], answer: 0 },
          { type: 'choice', prompt: 'cijela', promptLang: 'sr', options: ['целая', 'белая', 'красивая', 'первая'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'beo — bijel', ru: 'белый' },
            { sr: 'bela — bijela', ru: 'белая' },
            { sr: 'ceo — cijeli', ru: 'целый' },
            { sr: 'cela — cijela', ru: 'целая' },
            { sr: 'lepa — ljepa', ru: 'красивая' },
          ] },
          { type: 'minimal-pair', ru: 'белый (ijekavica)', options: ['bijel', 'bijal'], answer: 0 },
          { type: 'blank', ru: 'Дом белый.', before: 'Kuća je ', after: '.', answer: 'bijela', options: ['bijela', 'bela', 'bjela'] },
          { type: 'build', ru: 'Это вся правда.', sr: 'To je cijela istina.', extra: ['ceo', 'bijela'] },
        ],
      },
      {
        id: 's6u1l7',
        titleRu: 'Дни и месяцы: sreda/srijeda',
        titleSr: 'Sreda ili srijeda',
        insight:
          'Время меняется избирательно: sreda → srijeda, nedelja → nedjelja, mesec → mjesec, proleće → proljeće. Но ponedeljak, utorak, petak, subota — одинаковы. Опять работает только историческое ять.',
        exercises: [
          { type: 'choice', prompt: 'sreda (на ijekavica)', promptLang: 'ru', options: ['srijeda', 'sreda', 'sjeda', 'srijetda'], answer: 0 },
          { type: 'choice', prompt: 'nedjelja', promptLang: 'sr', options: ['воскресенье', 'суббота', 'неделя (7 дней)', 'понедельник'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sreda — srijeda', ru: 'среда' },
            { sr: 'nedelja — nedjelja', ru: 'воскресенье' },
            { sr: 'mesec — mjesec', ru: 'месяц' },
            { sr: 'proleće — proljeće', ru: 'весна' },
            { sr: 'subota', ru: 'суббота (одинаково)' },
          ] },
          { type: 'minimal-pair', ru: 'месяц (ijekavica)', options: ['mjesec', 'mesec'], answer: 0 },
          { type: 'blank', ru: 'Увидимся в среду.', before: 'Vidimo se u ', after: '.', answer: 'srijedu', options: ['srijedu', 'sredu', 'srijeda'] },
          { type: 'transform', sr: 'Proleće je stiglo.', ru: 'Пришла весна.', instruction: 'Скажите на ijekavica', options: ['Proljeće je stiglo.', 'Proleće je stiglo.', 'Proljevće je stiglo.'], answer: 0 },
        ],
      },
      {
        id: 's6u1l8',
        titleRu: 'Исключения: lek/lijek, tek/tek',
        titleSr: 'Lek ili lijek',
        insight:
          'Ловушки: lek → lijek и cena → cijena меняются, а tek («только») и krevet — нет. Пары запоминаются через частотные слова: чем чаще встречаете, тем быстрее «переключается» мозг.',
        exercises: [
          { type: 'choice', prompt: 'lek (на ijekavica)', promptLang: 'ru', options: ['lijek', 'lek', 'ljek', 'liek'], answer: 0 },
          { type: 'choice', prompt: 'cijena', promptLang: 'sr', options: ['цена', 'цепь', 'честь', 'цель'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'lek — lijek', ru: 'лекарство' },
            { sr: 'cena — cijena', ru: 'цена' },
            { sr: 'ceniti — cijeniti', ru: 'ценить' },
            { sr: 'tek', ru: 'только (одинаково)' },
            { sr: 'krevet', ru: 'кровать (одинаково)' },
          ] },
          { type: 'minimal-pair', ru: 'лекарство (ijekavica)', options: ['lijek', 'ljek'], answer: 0 },
          { type: 'blank', ru: 'Цена высокая.', before: '', after: ' je visoka.', answer: 'Cijena', options: ['Cijena', 'Cena', 'Cjena'] },
          { type: 'choice', prompt: 'tek (на ijekavica)', promptLang: 'ru', options: ['tek', 'tjiek', 'tjek', 'tejk'], answer: 0 },
        ],
      },
      {
        id: 's6u1l9',
        titleRu: 'Чтение на ijekavica',
        titleSr: 'Čitanje na ijekavici',
        insight:
          'Читать ijekavica легче, чем кажется: после десятка текстов «ije» перестаёт резать глаз. Главное — не переводить каждое слово, а узнавать целиком: dijete = dete, riječ = reč.',
        exercises: [
          { type: 'choice', prompt: 'Dijete pije mlijeko.', promptLang: 'sr', options: ['Ребёнок пьёт молоко', 'Ребёнок ест суп', 'Молоко пьёт ребёнок', 'Дитя читает книгу'], answer: 0 },
          { type: 'choice', prompt: 'Snijeg pada u srijedu.', promptLang: 'sr', options: ['Снег идёт в среду', 'Снег растает в среду', 'В среду будет дождь', 'Снег лежит в саду'], answer: 0 },
          { type: 'build', ru: 'Дитя читает песню.', sr: 'Dijete čita pjesmu.', extra: ['mjesec', 'riječ'] },
          { type: 'blank', ru: 'Лето тёплое.', before: '', after: ' je toplo.', answer: 'Ljeto', options: ['Ljeto', 'Leto', 'Ljete'] },
          { type: 'match', pairs: [
            { sr: 'dijete', ru: 'ребёнок' },
            { sr: 'mlijeko', ru: 'молоко' },
            { sr: 'snijeg', ru: 'снег' },
            { sr: 'cvijet', ru: 'цветок' },
            { sr: 'riječ', ru: 'слово' },
          ] },
          { type: 'minimal-pair', ru: 'цветок (ijekavica)', options: ['cvijet', 'cvet'], answer: 0 },
        ],
      },
      {
        id: 's6u1l10',
        titleRu: 'Тренировка: e → ije',
        titleSr: 'Vežba: e → ije',
        insight:
          'Преобразование ekavica → ijekavica — чисто механический навык: находим «e» из ятя и меняем на «ije». Скорость приходит с повторением, поэтому тренируем на коротких фразах.',
        exercises: [
          { type: 'transform', sr: 'Dete spava.', ru: 'Ребёнок спит.', instruction: 'Скажите на ijekavica', options: ['Dijete spava.', 'Dete spava.', 'Djiete spava.'], answer: 0 },
          { type: 'transform', sr: 'Reč je važna.', ru: 'Слово важное.', instruction: 'Скажите на ijekavica', options: ['Riječ je važna.', 'Reč je važna.', 'Reječ je važna.'], answer: 0 },
          { type: 'transform', sr: 'Cvet je lep.', ru: 'Цветок красивый.', instruction: 'Скажите на ijekavica', options: ['Cvijet je lijep.', 'Cvet je lep.', 'Cvijet je lep.'], answer: 0 },
          { type: 'blank', ru: 'Время летит.', before: '', after: ' leti.', answer: 'Vrijeme', options: ['Vrijeme', 'Vreme', 'Vrijeme'] },
          { type: 'minimal-pair', ru: 'снег (ijekavica)', options: ['snijeg', 'sneg'], answer: 0 },
          { type: 'minimal-pair', ru: 'грех (ijekavica)', options: ['grijeh', 'greh'], answer: 0 },
        ],
      },
      {
        id: 's6u1l11',
        titleRu: 'Понимание ijekavica на слух и в тексте',
        titleSr: 'Razumevanje ijekavice',
        insight:
          'В тексте ijekavica-слово обычно длиннее на один слог: mli-je-ko против mle-ko. Это помогает распознавать его даже в быстрой речи — «лишний» слог выдаёт стандарт.',
        exercises: [
          { type: 'choice', prompt: 'Ona čita vijesti na internetu.', promptLang: 'sr', options: ['Она читает новости в интернете', 'Она пишет новости', 'Она слушает вести', 'Она смотрит телевизор'], answer: 0 },
          { type: 'choice', prompt: 'Cijena lijeka je visoka.', promptLang: 'sr', options: ['Цена лекарства высокая', 'Лекарство дешёвое', 'Цена молока высокая', 'Лекарство дорогое в аптеке'], answer: 0 },
          { type: 'choice', prompt: 'приехать (ijekavica)', promptLang: 'ru', options: ['doći', 'dočijeti', 'dodi', 'dojeći'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'vijesti', ru: 'новости (ijek.)' },
            { sr: 'ljepota', ru: 'красота (ijek.)' },
            { sr: 'vjerovati', ru: 'верить (ijek.)' },
            { sr: 'cijeniti', ru: 'ценить (ijek.)' },
            { sr: 'nijedan', ru: 'ни один (ijek.)' },
          ] },
          { type: 'build', ru: 'Я верю тебе.', sr: 'Vjerujem ti.', extra: ['verujem', 'cijenim'] },
          { type: 'minimal-pair', ru: 'красота (ijekavica)', options: ['ljepota', 'lepota'], answer: 0 },
        ],
      },
      {
        id: 's6u1l12',
        titleRu: 'Итоговая практика: два стандарта',
        titleSr: 'Dva standarda: završna vežba',
        insight:
          'Два стандарта — один язык. Ваш навык: видеть «ije» и мгновенно вспоминать «e», видеть «e» и знать, где оно превратится в «ije». Этого достаточно, чтобы читать прессу обеих стран.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'mlijeko — mleko', ru: 'молоко' },
            { sr: 'dijete — dete', ru: 'ребёнок' },
            { sr: 'srijeda — sreda', ru: 'среда' },
            { sr: 'ovdje — ovde', ru: 'здесь' },
            { sr: 'cijena — cena', ru: 'цена' },
          ] },
          { type: 'minimal-pair', ru: 'время (ijekavica)', options: ['vrijeme', 'vreme'], answer: 0 },
          { type: 'minimal-pair', ru: 'белый (ekavica)', options: ['beo', 'bijel'], answer: 0 },
          { type: 'transform', sr: 'Vidimo se u sredu.', ru: 'Увидимся в среду.', instruction: 'Скажите на ijekavica', options: ['Vidimo se u srijedu.', 'Vidimo se u sredu.', 'Vidimo se u srijeda.'], answer: 0 },
          { type: 'build', ru: 'Где ты? — Здесь.', sr: 'Gdje si? — Ovdje.', extra: ['gde', 'ovde'] },
          { type: 'blank', ru: 'Это лекарство.', before: 'To je ', after: '.', answer: 'lijek', options: ['lijek', 'lek', 'liek'] },
        ],
      },
    ],
  },
  {
    id: 's6u2',
    titleRu: 'Словообразование',
    titleSr: 'Tvorba reči',
    icon: 'Boxes',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Слово — конструктор',
        paragraphs: [
          'Сербские слова собираются из корня, приставок и суффиксов: raz-govor-ljiv = raz (раз) + govor (говор) + ljiv (способность). Умение разбирать слово заменяет зубрёжку: одно корневое гнездо даёт 5–10 слов.',
          'Приставки чаще всего видовые и пространственные: na-, pro-, po-, u-, iz-, do-, pre-, za-, od-, raz-. Суффиксы задают часть речи: -nik/-telj/-ac (лица), -ica/-ost/-stvo (существительные), -an/-ljiv (прилагательные), -ovati/-irati (заимствованные глаголы).',
        ],
        examples: [
          { sr: 'učiti → učitelj → učionica', ru: 'учить → учитель → класс' },
          { sr: 'prijatelj → prijateljstvo', ru: 'друг → дружба' },
          { sr: 'grad → graditi → građevina', ru: 'город → строить → здание' },
        ],
      },
      {
        heading: 'Чередования согласных',
        paragraphs: [
          'Перед суффиксами согласные чередуются по закону: k → č, g → ž, h → š: ruka → ručni (ручной), jak → jači (сильнее), muž → muški (мужской), duh → duševan (душевный).',
          'Это то же чередование, что в русском (рука — ручной), поэтому русскоязычному оно даётся легко: система общая, меняются только детали.',
        ],
        examples: [
          { sr: 'ruka → ručni', ru: 'рука → ручной' },
          { sr: 'muž → muški', ru: 'муж → мужской' },
          { sr: 'jak → jači', ru: 'сильный → сильнее' },
        ],
      },
    ],
    lessons: [
      {
        id: 's6u1l13',
        titleRu: 'Корень — сердце слова',
        titleSr: 'Koren reči',
        insight:
          'Одно слово-гнездо открывает целое семейство: grad (город) → graditi (строить) → građevina (здание) → gradonačelnik (мэр). Учите корни, а не списки слов, — и словарный запас растёт сам.',
        exercises: [
          { type: 'choice', prompt: 'građevina', promptLang: 'sr', options: ['здание', 'город', 'градоначальник', 'стройка'], answer: 0 },
          { type: 'choice', prompt: 'мэр', promptLang: 'ru', options: ['gradonačelnik', 'građevina', 'graditelj', 'grad'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'grad', ru: 'город' },
            { sr: 'graditi', ru: 'строить' },
            { sr: 'građevina', ru: 'здание' },
            { sr: 'gradonačelnik', ru: 'мэр' },
            { sr: 'gradski', ru: 'городской' },
          ] },
          { type: 'morpheme-build', ru: 'строить', morphemes: ['grad', 'iti'], extra: ['građ', 'evati'], word: 'graditi' },
          { type: 'morpheme-build', ru: 'здание', morphemes: ['građ', 'evina'], extra: ['grad', 'nik'], word: 'građevina' },
          { type: 'blank', ru: 'Это городское здание.', before: 'To je ', after: ' građevina.', answer: 'gradska', options: ['gradska', 'grad', 'graditi'] },
        ],
      },
      {
        id: 's6u1l14',
        titleRu: 'Приставки na-, pro-, po-',
        titleSr: 'Prefiksi na-, pro-, po-',
        insight:
          'Приставки делают глагол совершенным и уточняют смысл: pisati → napisati (написать), čitati → pročitati (прочитать), moći → pomoći (помочь). Приставка = вид + оттенок значения.',
        exercises: [
          { type: 'choice', prompt: 'pročitati', promptLang: 'sr', options: ['прочитать', 'читать долго', 'читать', 'перечитать'], answer: 0 },
          { type: 'choice', prompt: 'написать', promptLang: 'ru', options: ['napisati', 'pisati', 'propisati', 'upisati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'napisati', ru: 'написать' },
            { sr: 'pročitati', ru: 'прочитать' },
            { sr: 'pomoći', ru: 'помочь' },
            { sr: 'pogoditi', ru: 'угадать' },
            { sr: 'poneti', ru: 'понести' },
          ] },
          { type: 'morpheme-build', ru: 'написать', morphemes: ['na', 'pis', 'ati'], extra: ['pro', 'evati'], word: 'napisati' },
          { type: 'blank', ru: 'Я прочитал книгу.', before: '', after: ' sam knjigu.', answer: 'Pročitao', options: ['Pročitao', 'Čitao', 'Pročita'] },
          { type: 'choice', prompt: 'Pogodio sam!', promptLang: 'sr', options: ['Я угадал!', 'Я написал!', 'Я помог!', 'Я прочитал!'], answer: 0 },
        ],
      },
      {
        id: 's6u1l15',
        titleRu: 'Приставки u-, iz-, do-, pre-',
        titleSr: 'Prefiksi u-, iz-, do-, pre-',
        insight:
          'Пространственная логика приставок прозрачна: u- (в) — ući (войти), iz- (из) — izaći (выйти), do- (до) — doći (прийти), pre- (через/пере) — preći (перейти), prevesti (перевести). Приставка рисует траекторию движения.',
        exercises: [
          { type: 'choice', prompt: 'izaći', promptLang: 'sr', options: ['выйти', 'войти', 'прийти', 'уйти'], answer: 0 },
          { type: 'choice', prompt: 'перейти (дорогу)', promptLang: 'ru', options: ['preći', 'doći', 'ući', 'izaći'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ući', ru: 'войти' },
            { sr: 'izaći', ru: 'выйти' },
            { sr: 'doći', ru: 'прийти' },
            { sr: 'preći', ru: 'перейти' },
            { sr: 'prevesti', ru: 'перевести' },
          ] },
          { type: 'build', ru: 'Он вошёл в комнату.', sr: 'Ušao je u sobu.', extra: ['izašao', 'prešao'] },
          { type: 'blank', ru: 'Я перевёл текст.', before: '', after: ' sam tekst.', answer: 'Preveo', options: ['Preveo', 'Prešao', 'Doneo'] },
          { type: 'choice', prompt: 'Kada dolaziš?', promptLang: 'sr', options: ['Когда ты придёшь?', 'Куда ты идёшь?', 'Когда ты уйдёшь?', 'Откуда ты пришёл?'], answer: 0 },
        ],
      },
      {
        id: 's6u1l16',
        titleRu: 'Приставки za-, o-, od-, raz-',
        titleSr: 'Prefiksi za-, o-, od-, raz-',
        insight:
          'Od- = «от» (odgovoriti — ответить), raz- = «раз» (razumeti — понять, razgovor — разговор). Приставки часто прозрачно совпадают с русскими: от-, раз-, за-, о-.',
        exercises: [
          { type: 'choice', prompt: 'zaboraviti', promptLang: 'sr', options: ['забыть', 'запомнить', 'уйти', 'ответить'], answer: 0 },
          { type: 'choice', prompt: 'ответить', promptLang: 'ru', options: ['odgovoriti', 'razumeti', 'otići', 'zaboraviti'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'zaboraviti', ru: 'забыть' },
            { sr: 'otići', ru: 'уйти' },
            { sr: 'odgovoriti', ru: 'ответить' },
            { sr: 'razumeti', ru: 'понять' },
            { sr: 'razgovor', ru: 'разговор' },
          ] },
          { type: 'morpheme-build', ru: 'понять', morphemes: ['raz', 'um', 'eti'], extra: ['razu', 'me'], word: 'razumeti' },
          { type: 'blank', ru: 'Я забыл ключ.', before: '', after: ' sam ključ.', answer: 'Zaboravio', options: ['Zaboravio', 'Razumeo', 'Odgovorio'] },
          { type: 'choice', prompt: 'Odgovori na pitanje!', promptLang: 'sr', options: ['Ответь на вопрос!', 'Задай вопрос!', 'Уходи с вопроса!', 'Забудь вопрос!'], answer: 0 },
        ],
      },
      {
        id: 's6u1l17',
        titleRu: 'Существительные: -nik, -telj, -ac',
        titleSr: 'Sufiksi -nik, -telj, -ac',
        insight:
          'Суффиксы -nik, -telj, -ac называют человека по занятию: raditi → radnik (рабочий), učiti → učitelj (учитель), slušati → slušalac (слушатель). Как русские -ник, -тель, -ец — система общая.',
        exercises: [
          { type: 'choice', prompt: 'učitelj', promptLang: 'sr', options: ['учитель', 'ученик', 'слушатель', 'рабочий'], answer: 0 },
          { type: 'choice', prompt: 'путник', promptLang: 'ru', options: ['putnik', 'putopis', 'putovanje', 'put'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'radnik', ru: 'рабочий' },
            { sr: 'putnik', ru: 'путник' },
            { sr: 'učitelj', ru: 'учитель' },
            { sr: 'slušalac', ru: 'слушатель' },
            { sr: 'čitalac', ru: 'читатель' },
          ] },
          { type: 'morpheme-build', ru: 'учитель', morphemes: ['uči', 'telj'], extra: ['učion', 'ica'], word: 'učitelj' },
          { type: 'morpheme-build', ru: 'слушатель', morphemes: ['sluša', 'lac'], extra: ['sluš', 'nik'], word: 'slušalac' },
          { type: 'blank', ru: 'Слушатели молчат.', before: '', after: ' ćute.', answer: 'Slušaoci', options: ['Slušaoci', 'Učitelji', 'Radnici'] },
        ],
      },
      {
        id: 's6u1l18',
        titleRu: 'Существительные: -ica, -inja, -ost',
        titleSr: 'Sufiksi -ica, -inja, -ost',
        insight:
          '-ica и -inja образуют женские существительные (učionica — класс, sluškinja — служанка), а -ost — абстрактные (radost — радость, mladost — молодость). Русские -ость — прямые когнаты: радость, молодость.',
        exercises: [
          { type: 'choice', prompt: 'učionica', promptLang: 'sr', options: ['класс/аудитория', 'учительница', 'учёба', 'школа'], answer: 0 },
          { type: 'choice', prompt: 'радость', promptLang: 'ru', options: ['radost', 'mladost', 'učionica', 'sluškinja'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'učionica', ru: 'класс/аудитория' },
            { sr: 'radnica', ru: 'работница' },
            { sr: 'sluškinja', ru: 'служанка' },
            { sr: 'radost', ru: 'радость' },
            { sr: 'mladost', ru: 'молодость' },
          ] },
          { type: 'morpheme-build', ru: 'класс (аудитория)', morphemes: ['uči', 'on', 'ica'], extra: ['učin', 'telj'], word: 'učionica' },
          { type: 'blank', ru: 'Молодость быстро проходит.', before: '', after: ' brzo prolazi.', answer: 'Mladost', options: ['Mladost', 'Radost', 'Učionica'] },
          { type: 'choice', prompt: 'To mi je velika radost.', promptLang: 'sr', options: ['Это мне большая радость', 'Это моя молодость', 'Это большой класс', 'Это моя работница'], answer: 0 },
        ],
      },
      {
        id: 's6u1l19',
        titleRu: 'Отглагольные: -anje, -enje, -stvo',
        titleSr: 'Sufiksi -anje, -enje, -stvo',
        insight:
          '-anje/-enje превращают глагол в процесс (čitati → čitanje — чтение), а -stvo — в отвлечённое понятие (prijatelj → prijateljstvo — дружба, brat → bratstvo — братство). Русские -ание/-ение/-ство — те же суффиксы.',
        exercises: [
          { type: 'choice', prompt: 'prijateljstvo', promptLang: 'sr', options: ['дружба', 'друг', 'подружиться', 'дружелюбный'], answer: 0 },
          { type: 'choice', prompt: 'чтение', promptLang: 'ru', options: ['čitanje', 'pisanje', 'učenje', 'bratstvo'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitanje', ru: 'чтение' },
            { sr: 'pisanje', ru: 'писание' },
            { sr: 'učenje', ru: 'учение' },
            { sr: 'bratstvo', ru: 'братство' },
            { sr: 'prijateljstvo', ru: 'дружба' },
          ] },
          { type: 'morpheme-build', ru: 'дружба', morphemes: ['prijatelj', 'stvo'], extra: ['brat', 'anje'], word: 'prijateljstvo' },
          { type: 'blank', ru: 'Учение — это свет.', before: '', after: ' je svetlost.', answer: 'Učenje', options: ['Učenje', 'Čitanje', 'Pisanje'] },
          { type: 'choice', prompt: 'Njihovo bratstvo je jako.', promptLang: 'sr', options: ['Их братство сильно', 'Их дружба сильна', 'Их учение сильно', 'Их чтение сильно'], answer: 0 },
        ],
      },
      {
        id: 's6u1l20',
        titleRu: 'Прилагательные: -an, -iv',
        titleSr: 'Sufiksi -an, -iv',
        insight:
          '-an и -iv делают прилагательные от корней: vredan (трудолюбивый), ozbiljan (серьёзный), zabavan (весёлый), opasan (опасный). Суффикс — подсказка части речи ещё до перевода.',
        exercises: [
          { type: 'choice', prompt: 'ozbiljan', promptLang: 'sr', options: ['серьёзный', 'весёлый', 'опасный', 'любезный'], answer: 0 },
          { type: 'choice', prompt: 'весёлый', promptLang: 'ru', options: ['zabavan', 'vredan', 'opasan', 'ozbiljan'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'vredan', ru: 'трудолюбивый' },
            { sr: 'ozbiljan', ru: 'серьёзный' },
            { sr: 'zabavan', ru: 'весёлый' },
            { sr: 'opasan', ru: 'опасный' },
            { sr: 'ljubazan', ru: 'любезный' },
          ] },
          { type: 'morpheme-build', ru: 'серьёзный', morphemes: ['ozbilj', 'an'], extra: ['ozb', 'iv'], word: 'ozbiljan' },
          { type: 'blank', ru: 'Это опасная ситуация.', before: 'To je ', after: ' situacija.', answer: 'opasna', options: ['opasna', 'ozbiljna', 'zabavna'] },
          { type: 'choice', prompt: 'On je veoma vredan.', promptLang: 'sr', options: ['Он очень трудолюбивый', 'Он очень серьёзный', 'Он очень весёлый', 'Он очень опасный'], answer: 0 },
        ],
      },
      {
        id: 's6u1l21',
        titleRu: 'Уменьшительные: -ić, -ica',
        titleSr: 'Umanjenice',
        insight:
          'Уменьшительные суффиксы добавляют ласку или малый размер: sto → stolić (столик), kuća → kućica (домик), sestra → sestrica (сестрёнка). Как русские -ик, -иц(а): столик, домик.',
        exercises: [
          { type: 'choice', prompt: 'kućica', promptLang: 'sr', options: ['домик', 'кухня', 'квартира', 'большой дом'], answer: 0 },
          { type: 'choice', prompt: 'столик', promptLang: 'ru', options: ['stolić', 'sto', 'stolica', 'kućica'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'stolić', ru: 'столик' },
            { sr: 'kućica', ru: 'домик' },
            { sr: 'sestrica', ru: 'сестрёнка' },
            { sr: 'bratić', ru: 'двоюродный брат' },
            { sr: 'devojčica', ru: 'девочка' },
          ] },
          { type: 'morpheme-build', ru: 'домик', morphemes: ['kuć', 'ica'], extra: ['kuće', 'ić'], word: 'kućica' },
          { type: 'blank', ru: 'Сестрёнка спит.', before: '', after: ' spava.', answer: 'Sestrica', options: ['Sestrica', 'Sestra', 'Kućica'] },
          { type: 'choice', prompt: 'Moja devojčica raste.', promptLang: 'sr', options: ['Моя девочка растёт', 'Моя сестра работает', 'Моя девушка уехала', 'Моя кукла сломалась'], answer: 0 },
        ],
      },
      {
        id: 's6u1l22',
        titleRu: 'Заимствованные суффиксы: -ovati, -irati',
        titleSr: 'Sufiksi -ovati, -irati',
        insight:
          'Международные корни получают сербские глагольные суффиксы: organiz- + -ovati = organizovati, telefon- + -irati = telefonirati, analiz- + -irati = analizirati. Узнали корень — поняли глагол без словаря.',
        exercises: [
          { type: 'choice', prompt: 'telefonirati', promptLang: 'sr', options: ['звонить по телефону', 'смотреть телевизор', 'фотографировать', 'писать письмо'], answer: 0 },
          { type: 'choice', prompt: 'организовать', promptLang: 'ru', options: ['organizovati', 'organizam', 'organizacija', 'organ'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'telefonirati', ru: 'звонить' },
            { sr: 'organizovati', ru: 'организовать' },
            { sr: 'analizirati', ru: 'анализировать' },
            { sr: 'studirati', ru: 'учиться (в вузе)' },
            { sr: 'informacija', ru: 'информация' },
          ] },
          { type: 'morpheme-build', ru: 'организовать', morphemes: ['organiz', 'ovati'], extra: ['organ', 'irati'], word: 'organizovati' },
          { type: 'blank', ru: 'Я учусь в университете.', before: '', after: ' na fakultetu.', answer: 'Studiram', options: ['Studiram', 'Analiziram', 'Telefoniram'] },
          { type: 'choice', prompt: 'Analizirali smo podatke.', promptLang: 'sr', options: ['Мы проанализировали данные', 'Мы организовали данные', 'Мы позвонили по данным', 'Мы учили данные'], answer: 0 },
        ],
      },
      {
        id: 's6u1l23',
        titleRu: 'Чередования: k↔č, g↔ž, h↔š',
        titleSr: 'Izmene suglasnika',
        insight:
          'Перед суффиксами согласные чередуются: k → č (ruka → ručni), g → ž (drag → draži), ž → š (muž → muški), h → š (duh → duševan). Это то же чередование, что в русском (рука — ручной), поэтому интуитивно знакомо.',
        exercises: [
          { type: 'choice', prompt: 'ručni (от ruka)', promptLang: 'sr', options: ['ручной', 'ножной', 'душевный', 'мужской'], answer: 0 },
          { type: 'choice', prompt: 'мужской', promptLang: 'ru', options: ['muški', 'muževan', 'duševan', 'ručni'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ruka → ručni', ru: 'рука → ручной' },
            { sr: 'jak → jači', ru: 'сильный → сильнее' },
            { sr: 'drag → draži', ru: 'дорогой → дороже' },
            { sr: 'muž → muški', ru: 'муж → мужской' },
            { sr: 'duh → duševan', ru: 'дух → душевный' },
          ] },
          { type: 'morpheme-build', ru: 'душевный', morphemes: ['duš', 'evan'], extra: ['duh', 'ovan'], word: 'duševan' },
          { type: 'minimal-pair', ru: 'ручной', options: ['ručni', 'rukni'], answer: 0 },
          { type: 'choice', prompt: 'Ona je duševna osoba.', promptLang: 'sr', options: ['Она душевный человек', 'Она духовный человек', 'Она ручной человек', 'Она мужской человек'], answer: 0 },
        ],
      },
      {
        id: 's6u1l24',
        titleRu: 'Приставка меняет вид',
        titleSr: 'Prefiks menja vid',
        insight:
          'Приставка не только уточняет смысл, но и делает глагол совершенным: pisati (процесс) → napisati (результат), kupovati (покупать) → kupiti (купить). Вид — главная «прошивка» сербского глагола.',
        exercises: [
          { type: 'choice', prompt: 'napisati (вид)', promptLang: 'sr', options: ['совершенный', 'несовершенный', 'прошедший', 'будущий'], answer: 0 },
          { type: 'choice', prompt: 'купить (результат)', promptLang: 'ru', options: ['kupiti', 'kupovati', 'prodati', 'plaćati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pisati → napisati', ru: 'писать → написать' },
            { sr: 'graditi → sagraditi', ru: 'строить → построить' },
            { sr: 'učiti → naučiti', ru: 'учить → выучить' },
            { sr: 'davati → dati', ru: 'давать → дать' },
            { sr: 'kupovati → kupiti', ru: 'покупать → купить' },
          ] },
          { type: 'transform', sr: 'Pišem pismo.', ru: 'Я пишу письмо.', instruction: 'Скажите о завершённом действии (будущее)', options: ['Napišem pismo.', 'Pisao sam pismo.', 'Pišem pismo.'], answer: 0 },
          { type: 'blank', ru: 'Я выучил сербский.', before: '', after: ' sam srpski.', answer: 'Naučio', options: ['Naučio', 'Učio', 'Učim'] },
          { type: 'choice', prompt: 'Kupio sam poklon.', promptLang: 'sr', options: ['Я купил подарок', 'Я покупаю подарок', 'Я продал подарок', 'Я дарю подарок'], answer: 0 },
        ],
      },
      {
        id: 's6u1l25',
        titleRu: 'Сложные слова: putopis, železnica',
        titleSr: 'Složenice',
        insight:
          'Сербский охотно склеивает слова: put + opis = putopis (путевые заметки), železo → železnica (железная дорога), voda + vod = vodovod (водопровод). Разрезай сложное слово пополам — и перевод очевиден.',
        exercises: [
          { type: 'choice', prompt: 'putopis', promptLang: 'sr', options: ['путевые заметки', 'путешествие', 'дорожная карта', 'паспорт'], answer: 0 },
          { type: 'choice', prompt: 'водопровод', promptLang: 'ru', options: ['vodovod', 'vodopad', 'vodostaj', 'vodnik'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'putopis', ru: 'путевые заметки' },
            { sr: 'železnica', ru: 'железная дорога' },
            { sr: 'vodovod', ru: 'водопровод' },
            { sr: 'samostalan', ru: 'самостоятельный' },
            { sr: 'jednosoban', ru: 'однокомнатный' },
          ] },
          { type: 'morpheme-build', ru: 'путевые заметки', morphemes: ['put', 'o', 'pis'], extra: ['puto', 'anje'], word: 'putopis' },
          { type: 'morpheme-build', ru: 'самостоятельный', morphemes: ['samo', 'stalan'], extra: ['sam', 'stan'], word: 'samostalan' },
          { type: 'choice', prompt: 'Putujem železnicom.', promptLang: 'sr', options: ['Я еду поездом', 'Я пишу путевые заметки', 'Я работаю на водопроводе', 'Я живу один'], answer: 0 },
        ],
      },
      {
        id: 's6u1l26',
        titleRu: 'Приставки ne-, pre-, među-, pod-',
        titleSr: 'Prefiksi ne-, pre-, među-, pod-',
        insight:
          'Приставки работают и вне глаголов: ne- (не) — nezavisan (независимый), pre- (очень/пере) — prelep (очень красивый), među- (меж) — međunarodni (международный), pod- (под) — podrška (поддержка). Логика та же, что в русском.',
        exercises: [
          { type: 'choice', prompt: 'nezavisan', promptLang: 'sr', options: ['независимый', 'зависимый', 'знаменитый', 'неизвестный'], answer: 0 },
          { type: 'choice', prompt: 'международный', promptLang: 'ru', options: ['međunarodni', 'narodni', 'medunarodni', 'prelepi'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nezavisan', ru: 'независимый' },
            { sr: 'prelepa', ru: 'очень красивая' },
            { sr: 'međunarodni', ru: 'международный' },
            { sr: 'podrška', ru: 'поддержка' },
            { sr: 'neobičan', ru: 'необычный' },
          ] },
          { type: 'morpheme-build', ru: 'независимый', morphemes: ['ne', 'zavis', 'an'], extra: ['nez', 'avis', 'ost'], word: 'nezavisan' },
          { type: 'blank', ru: 'Это очень красивый город.', before: 'To je ', after: ' grad.', answer: 'prelep', options: ['prelep', 'lep', 'međunarodni'] },
          { type: 'choice', prompt: 'Hvala na podršci!', promptLang: 'sr', options: ['Спасибо за поддержку!', 'Спасибо за подарок!', 'Спасибо за переезд!', 'Спасибо за всё!'], answer: 0 },
        ],
      },
      {
        id: 's6u1l27',
        titleRu: 'Абстракции: -ost, -enje, -stvo',
        titleSr: 'Apstraktne imenice',
        insight:
          'Абстрактные понятия строятся тремя главными суффиксами: -ost (mladost — молодость), -enje/-anje (rešenje — решение), -stvo (jedinstvo — единство). Видите суффикс — понимаете категорию слова.',
        exercises: [
          { type: 'choice', prompt: 'rešenje', promptLang: 'sr', options: ['решение', 'речь', 'река', 'результат'], answer: 0 },
          { type: 'choice', prompt: 'единство', promptLang: 'ru', options: ['jedinstvo', 'jedan', 'jednakost', 'jednota'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'starost', ru: 'старость' },
            { sr: 'mladost', ru: 'молодость' },
            { sr: 'rešenje', ru: 'решение' },
            { sr: 'jedinstvo', ru: 'единство' },
            { sr: 'sloboda', ru: 'свобода' },
          ] },
          { type: 'morpheme-build', ru: 'единство', morphemes: ['jedin', 'stvo'], extra: ['jedi', 'ost'], word: 'jedinstvo' },
          { type: 'blank', ru: 'Мы нашли решение.', before: 'Pronašli smo ', after: '.', answer: 'rešenje', options: ['rešenje', 'reč', 'reku'] },
          { type: 'choice', prompt: 'Sloboda je važna.', promptLang: 'sr', options: ['Свобода важна', 'Молодость важна', 'Решение важно', 'Единство важно'], answer: 0 },
        ],
      },
      {
        id: 's6u1l28',
        titleRu: 'Прилагательные от глаголов: -ljiv',
        titleSr: 'Sufiks -ljiv',
        insight:
          '-ljiv добавляет значение «способный, склонный»: razgovarati → razgovorljiv (разговорчивый), zaboraviti → nezaboravljiv (незабываемый), menjati → promenljiv (переменчивый). Как русское -чивый: разговорчивый.',
        exercises: [
          { type: 'choice', prompt: 'nezaboravljiv', promptLang: 'sr', options: ['незабываемый', 'забывчивый', 'непонятный', 'независимый'], answer: 0 },
          { type: 'choice', prompt: 'разговорчивый', promptLang: 'ru', options: ['razgovorljiv', 'razgovoran', 'razgovetljiv', 'govorljiv'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'razgovorljiv', ru: 'разговорчивый' },
            { sr: 'nezaboravljiv', ru: 'незабываемый' },
            { sr: 'promenljiv', ru: 'переменчивый' },
            { sr: 'shvatljiv', ru: 'понятный' },
            { sr: 'kretljiv', ru: 'подвижный' },
          ] },
          { type: 'morpheme-build', ru: 'незабываемый', morphemes: ['ne', 'zaborav', 'ljiv'], extra: ['nez', 'abor', 'nost'], word: 'nezaboravljiv' },
          { type: 'blank', ru: 'Погода переменчивая.', before: 'Vreme je ', after: '.', answer: 'promenljivo', options: ['promenljivo', 'promenljiv', 'promenljiva'] },
          { type: 'choice', prompt: 'To je bilo nezaboravljivo putovanje.', promptLang: 'sr', options: ['Это было незабываемое путешествие', 'Это было забытое путешествие', 'Это было долгое путешествие', 'Это было странное путешествие'], answer: 0 },
        ],
      },
      {
        id: 's6u1l29',
        titleRu: 'Разбор слова: тренажёр морфем',
        titleSr: 'Analiza reči',
        insight:
          'Соберите слово из морфем — и его больше не нужно учить: ne + prijatelj + stvo = neprijateljstvo (вражда), iz + uzet + ak = izuzetak (исключение). Морфемный разбор — главный инструмент чтения на B2.',
        exercises: [
          { type: 'morpheme-build', ru: 'вражда', morphemes: ['ne', 'prijatelj', 'stvo'], extra: ['prijatel', 'nost'], word: 'neprijateljstvo' },
          { type: 'morpheme-build', ru: 'исключение', morphemes: ['iz', 'uzet', 'ak'], extra: ['izu', 'zet', 'anje'], word: 'izuzetak' },
          { type: 'morpheme-build', ru: 'посредник', morphemes: ['posred', 'nik'], extra: ['posre', 'dstvo'], word: 'posrednik' },
          { type: 'choice', prompt: 'posrednik', promptLang: 'sr', options: ['посредник', 'посредственный', 'середина', 'средство'], answer: 0 },
          { type: 'choice', prompt: 'izuzetak', promptLang: 'sr', options: ['исключение', 'изъятие', 'известие', 'искусство'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'neprijateljstvo', ru: 'вражда' },
            { sr: 'izuzetak', ru: 'исключение' },
            { sr: 'posrednik', ru: 'посредник' },
            { sr: 'preporuka', ru: 'рекомендация' },
            { sr: 'predlog', ru: 'предложение' },
          ] },
        ],
      },
      {
        id: 's6u1l30',
        titleRu: 'Итоговая практика словообразования',
        titleSr: 'Tvorba reči: završna vežba',
        insight:
          'Финальная проверка: разбирайте незнакомое слово на морфемы — корень даст смысл, суффикс — часть речи, приставка — оттенок. Этим навыком пользуются носители каждый день, даже не замечая.',
        exercises: [
          { type: 'morpheme-build', ru: 'прочитать', morphemes: ['pro', 'čit', 'ati'], extra: ['proč', 'itanje'], word: 'pročitati' },
          { type: 'morpheme-build', ru: 'дружба', morphemes: ['prijatelj', 'stvo'], extra: ['prijatel', 'ica'], word: 'prijateljstvo' },
          { type: 'minimal-pair', ru: 'учитель', options: ['učitelj', 'učionica'], answer: 0 },
          { type: 'choice', prompt: 'Prijateljstvo je važno.', promptLang: 'sr', options: ['Дружба важна', 'Друг важен', 'Учение важно', 'Братство важно'], answer: 0 },
          { type: 'choice', prompt: 'она написала письмо', promptLang: 'ru', options: ['Ona je napisala pismo.', 'Ona je pisala pismo.', 'Ona piše pismo.', 'Ona je pročitala pismo.'], answer: 0 },
          { type: 'blank', ru: 'Это незабываемый день.', before: 'To je ', after: ' dan.', answer: 'nezaboravljiv', options: ['nezaboravljiv', 'nezavisan', 'zabavan'] },
        ],
      },
    ],
  },
  {
    id: 's6u3',
    titleRu: 'Стили и регистры',
    titleSr: 'Stilovi i registri',
    icon: 'Mic',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Три регистра речи',
        paragraphs: [
          'Одну и ту же мысль можно сказать в трёх регистрах: разговорном (faca, keš, ajde), нейтральном (čovek, novac, hajde) и формальном (gospodin, sredstva, molim vas). Ошибка регистра заметнее ошибки грамматики: «keš» на собеседовании звучит нелепо.',
          'Ключевые маркеры формальности: обращение Vi вместо ti, kondicional вежливости (bih li mogli), канцеляризмы (izjaviti, saopštiti, obavestiti). Маркеры разговорности: частицы (bre, baš), жаргон (kul, fora), уменьшительные.',
        ],
        examples: [
          { sr: 'Možeš li da mi pomogneš?', ru: 'Можешь помочь? (ti)' },
          { sr: 'Možete li da mi pomognete?', ru: 'Не могли бы вы помочь? (Vi)' },
          { sr: 'Bih li mogli da mi pomognete?', ru: 'Не могли бы вы помочь? (форм.)' },
        ],
      },
      {
        heading: 'Письменные связки',
        paragraphs: [
          'Письменный текст держится на связках: takođe (также), pored toga (кроме того), međutim (однако), stoga (поэтому), dakle (итак), zapravo (на самом деле). Они превращают набор фраз в связное рассуждение.',
          'Новостной стиль любит безличное: navodi se (указывается), saopšteno je (сообщено), dogodilo se (произошло). Академический — термины: istraživanje, metod, podatak, zaključak.',
        ],
        examples: [
          { sr: 'Međutim, situacija se menja.', ru: 'Однако ситуация меняется.' },
          { sr: 'U izveštaju se navodi da...', ru: 'В отчёте указывается, что...' },
          { sr: 'Stoga zaključujemo da...', ru: 'Поэтому заключаем, что...' },
        ],
      },
    ],
    lessons: [
      {
        id: 's6u1l31',
        titleRu: 'Три регистра: faca, čovek, gospodin',
        titleSr: 'Tri registra',
        insight:
          'Регистр — это «одежда» слова: faca (разг.), čovek (нейтр.), gospodin (форм.) называют одно и то же, но создают разное впечатление. Выбирайте регистр под ситуацию, а не по словарю.',
        exercises: [
          { type: 'choice', prompt: 'faca (разговорное)', promptLang: 'sr', options: ['чел/тип (разг.)', 'господин', 'человек', 'мужчина'], answer: 0 },
          { type: 'choice', prompt: 'господин (формально)', promptLang: 'ru', options: ['gospodin', 'čovek', 'faca', 'brate'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'faca', ru: 'чел (разг.)' },
            { sr: 'čovek', ru: 'человек (нейтр.)' },
            { sr: 'gospodin', ru: 'господин (форм.)' },
            { sr: 'klinac', ru: 'пацан (разг.)' },
            { sr: 'maloletnik', ru: 'несовершеннолетний (офиц.)' },
          ] },
          { type: 'choice', prompt: 'Kako se kaže formalno «reći»?', promptLang: 'sr', options: ['iskazati', 'reći', 'pričati', 'lupiti'], answer: 0 },
          { type: 'blank', ru: 'Уважаемый господин!', before: 'Poštovani ', after: '!', answer: 'gospodine', options: ['gospodine', 'čoveče', 'faco'] },
          { type: 'choice', prompt: 'Taj klinac je zabavan.', promptLang: 'sr', options: ['Этот пацан весёлый (разг.)', 'Этот господин весёлый', 'Этот человек весёлый', 'Этот ребёнок спит'], answer: 0 },
        ],
      },
      {
        id: 's6u1l32',
        titleRu: 'Ti и Vi: вежливое «вы»',
        titleSr: 'Ti i Vi',
        insight:
          'Сербское «Vi» работает как русское «вы»: незнакомым, старшим, в официальной обстановке. Глагол при этом во множественном числе: Možete li...? (а не Možeš li...?). Ошибиться в сторону «ti» — грубость, в сторону «Vi» — просто вежливость.',
        exercises: [
          { type: 'choice', prompt: 'Možete li da mi pomognete?', promptLang: 'sr', options: ['Вы можете мне помочь?', 'Ты можешь мне помочь?', 'Он может помочь?', 'Мы можем помочь?'], answer: 0 },
          { type: 'choice', prompt: 'извините (вежливо)', promptLang: 'ru', options: ['izvinite', 'izvini', 'izvinjavam', 'oprosti'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'molim te', ru: 'пожалуйста (ti)' },
            { sr: 'molim vas', ru: 'пожалуйста (Vi)' },
            { sr: 'izvini', ru: 'извини' },
            { sr: 'izvinite', ru: 'извините' },
            { sr: 'sedite', ru: 'садитесь (Vi)' },
          ] },
          { type: 'transform', sr: 'Možeš li da mi pomogneš?', ru: 'Можешь мне помочь?', instruction: 'Сделайте вежливо (Vi)', options: ['Možete li da mi pomognete?', 'Možeš li da mi pomognete?', 'Možete li da mi pomogneš?'], answer: 0 },
          { type: 'blank', ru: 'Садитесь, пожалуйста. (Vi)', before: '', after: ', molim vas.', answer: 'Sedite', options: ['Sedite', 'Sedi', 'Sedimo'] },
          { type: 'choice', prompt: 'Kako ste?', promptLang: 'sr', options: ['Как вы? (вежл.)', 'Как ты?', 'Как они?', 'Что это?'], answer: 0 },
        ],
      },
      {
        id: 's6u1l33',
        titleRu: 'Официально-деловой стиль',
        titleSr: 'Zvanični stil',
        insight:
          'Деловое письмо строится на формулах: Poštovani... (уважаемые), Želim da vas obavestim (хочу уведомить вас), Bih li mogli...? (не могли бы вы...). Это готовые «кирпичи» — заучивайте целиком.',
        exercises: [
          { type: 'choice', prompt: 'Poštovani,', promptLang: 'sr', options: ['Уважаемые,', 'Привет,', 'Дорогой,', 'Слушай,'], answer: 0 },
          { type: 'choice', prompt: 'уведомить', promptLang: 'ru', options: ['obavestiti', 'pitati', 'reći', 'kazati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'poštovani', ru: 'уважаемые' },
            { sr: 'obavestiti', ru: 'уведомить' },
            { sr: 'bih li mogli', ru: 'не могли бы вы' },
            { sr: 'uz najbolje želje', ru: 'с наилучшими пожеланиями' },
            { sr: 'prijava', ru: 'заявка' },
          ] },
          { type: 'build', ru: 'Не могли бы вы мне помочь?', sr: 'Bih li mogli da mi pomognete?', extra: ['možete', 'molim'] },
          { type: 'blank', ru: 'Хочу вас уведомить.', before: 'Želim da vas ', after: '.', answer: 'obavestim', options: ['obavestim', 'pitam', 'kažem'] },
          { type: 'choice', prompt: 'Uz najbolje želje.', promptLang: 'sr', options: ['С наилучшими пожеланиями', 'С лучшими друзьями', 'С большими желаниями', 'С наилучшими результатами'], answer: 0 },
        ],
      },
      {
        id: 's6u1l34',
        titleRu: 'Разговорный стиль: bre, brate, ajde',
        titleSr: 'Razgovorni stil',
        insight:
          'Разговорные частицы bre, brate, care, ajde — социальный клей речи: Ajde, brate! (Давай, братан!). Их нельзя перевести слово в слово — они задают тон дружеского общения. В формальной речи им не место.',
        exercises: [
          { type: 'choice', prompt: 'Ajde, brate!', promptLang: 'sr', options: ['Давай, братан!', 'Иди, господин!', 'Брат, уходи!', 'Пока, друг!'], answer: 0 },
          { type: 'choice', prompt: 'братан (обращение)', promptLang: 'ru', options: ['brate', 'brat', 'bratić', 'bre'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bre', ru: 'эй/чувак (разг.)' },
            { sr: 'brate', ru: 'братан' },
            { sr: 'ajde', ru: 'давай' },
            { sr: 'care', ru: 'царь (обращение)' },
            { sr: 'fazon', ru: 'прикол/типа' },
          ] },
          { type: 'blank', ru: 'Давай, пошли!', before: '', after: ', idemo!', answer: 'Ajde', options: ['Ajde', 'Poštovani', 'Molim'] },
          { type: 'choice', prompt: 'Šta je, bre?', promptLang: 'sr', options: ['Что такое, чувак?', 'Что вы сказали?', 'Что это стоит?', 'Что случилось, господин?'], answer: 0 },
          { type: 'transform', sr: 'Hajde da idemo.', ru: 'Пойдём.', instruction: 'Скажите разговорно, обращаясь к другу', options: ['Ajde, brate, idemo.', 'Poštovani, idemo.', 'Hajdemo, gospodine.'], answer: 0 },
        ],
      },
      {
        id: 's6u1l35',
        titleRu: 'Частицы: baš, ipak, zar, valjda',
        titleSr: 'Rečce baš, ipak, zar, valjda',
        insight:
          'Частицы — специи речи: baš (именно/очень), ipak (всё же), zar (неужели), valjda (наверное). Они не меняют смысл, но меняют интонацию мысли. Без них речь звучит книжно и плоско.',
        exercises: [
          { type: 'choice', prompt: 'ipak', promptLang: 'sr', options: ['всё же', 'именно', 'неужели', 'наверное'], answer: 0 },
          { type: 'choice', prompt: 'неужели', promptLang: 'ru', options: ['zar', 'baš', 'ipak', 'valjda'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'baš', ru: 'именно/очень' },
            { sr: 'ipak', ru: 'всё же' },
            { sr: 'zar', ru: 'неужели' },
            { sr: 'valjda', ru: 'наверное' },
            { sr: 'dakle', ru: 'итак' },
          ] },
          { type: 'blank', ru: 'Неужели ты уходишь?', before: '', after: ' odlaziš?', answer: 'Zar', options: ['Zar', 'Baš', 'Valjda'] },
          { type: 'choice', prompt: 'Baš mi se sviđa.', promptLang: 'sr', options: ['Мне очень нравится', 'Мне не нравится', 'Мне всё равно', 'Мне кажется'], answer: 0 },
          { type: 'choice', prompt: 'Valjda će doći.', promptLang: 'sr', options: ['Наверное, он придёт', 'Он точно придёт', 'Он не придёт', 'Он уже пришёл'], answer: 0 },
        ],
      },
      {
        id: 's6u1l36',
        titleRu: 'Синонимы регистра: reći/kazati/izjaviti',
        titleSr: 'Sinonimi registra',
        insight:
          'Синонимы различаются регистром: reći (сказать, нейтр.), kazati (сказать, нейтр.-книжн.), izjaviti (заявить, офиц.). Новостной стиль избегает reći: там министар je izjavio, saopšteno je, navodi se.',
        exercises: [
          { type: 'choice', prompt: 'izjaviti (официально)', promptLang: 'sr', options: ['заявить', 'сказать', 'спросить', 'ответить'], answer: 0 },
          { type: 'choice', prompt: 'приобрести (книжн.)', promptLang: 'ru', options: ['nabaviti', 'kupiti', 'uzeti', 'imati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'reći', ru: 'сказать (нейтр.)' },
            { sr: 'kazati', ru: 'сказать (книжн.)' },
            { sr: 'izjaviti', ru: 'заявить (офиц.)' },
            { sr: 'kupiti', ru: 'купить' },
            { sr: 'nabaviti', ru: 'приобрести' },
          ] },
          { type: 'choice', prompt: 'Ministar je izjavio da...', promptLang: 'sr', options: ['Министр заявил, что...', 'Министр спросил, что...', 'Министр сказал другу, что...', 'Министр написал, что...'], answer: 0 },
          { type: 'transform', sr: 'Rekao je da dolazi.', ru: 'Он сказал, что придёт.', instruction: 'Скажите официально', options: ['Izjavio je da dolazi.', 'Pitao je da dolazi.', 'Napisao je da dolazi.'], answer: 0 },
          { type: 'blank', ru: 'Мы приобрели оборудование.', before: '', after: ' smo opremu.', answer: 'Nabavili', options: ['Nabavili', 'Kupovali', 'Imali'] },
        ],
      },
      {
        id: 's6u1l37',
        titleRu: 'Смягчение: bih, malo, možda',
        titleSr: 'Ublažavanje',
        insight:
          'Вежливость смягчается kondicionalom и «мелкими» словами: Ne bih rekao. (Не сказал бы.), Možda bismo mogli... (Может, мы могли бы...). Смягчение — признак высокого уровня владения: так говорят, чтобы не давить.',
        exercises: [
          { type: 'choice', prompt: 'Ne bih rekao.', promptLang: 'sr', options: ['Не сказал бы', 'Не скажу', 'Не говорил', 'Не скажите'], answer: 0 },
          { type: 'choice', prompt: 'может быть', promptLang: 'ru', options: ['možda', 'baš', 'zar', 'ipak'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bih', ru: 'бы (конд.)' },
            { sr: 'malo', ru: 'немного' },
            { sr: 'možda', ru: 'может быть' },
            { sr: 'nekako', ru: 'как-то' },
            { sr: 'valjda', ru: 'наверное' },
          ] },
          { type: 'blank', ru: 'Я бы не сказал, что это трудно.', before: 'Ne ', after: ' rekao da je teško.', answer: 'bih', options: ['bih', 'sam', 'ću'] },
          { type: 'transform', sr: 'Moraš da dođeš.', ru: 'Ты должен прийти.', instruction: 'Смягчите: «Может, ты мог бы прийти»', options: ['Možda bi mogao da dođeš.', 'Moraš sigurno da dođeš.', 'Dođi odmah.'], answer: 0 },
          { type: 'choice', prompt: 'Bilo bi dobro da razmisliš.', promptLang: 'sr', options: ['Было бы неплохо подумать', 'Думай хорошо', 'Подумай обязательно', 'Хорошо подумал'], answer: 0 },
        ],
      },
      {
        id: 's6u1l38',
        titleRu: 'Письменные связки: međutim, stoga',
        titleSr: 'Poveznici',
        insight:
          'Связки — клей письменного текста: takođe (также), pored toga (кроме того), međutim (однако), stoga (поэтому), dakle (итак). Пара абзацев с этими словами читается как рассуждение, а не как список фраз.',
        exercises: [
          { type: 'choice', prompt: 'međutim', promptLang: 'sr', options: ['однако', 'также', 'поэтому', 'итак'], answer: 0 },
          { type: 'choice', prompt: 'кроме того', promptLang: 'ru', options: ['pored toga', 'takođe', 'stoga', 'doduše'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'takođe', ru: 'также' },
            { sr: 'pored toga', ru: 'кроме того' },
            { sr: 'međutim', ru: 'однако' },
            { sr: 'stoga', ru: 'поэтому' },
            { sr: 'dakle', ru: 'итак' },
          ] },
          { type: 'blank', ru: 'Однако ситуация меняется.', before: '', after: ', situacija se menja.', answer: 'Međutim', options: ['Međutim', 'Stoga', 'Takođe'] },
          { type: 'blank', ru: 'Поэтому мы заключаем, что...', before: '', after: ' zaključujemo da...', answer: 'Stoga', options: ['Stoga', 'Međutim', 'Doduše'] },
          { type: 'choice', prompt: 'Dakle, sve je jasno.', promptLang: 'sr', options: ['Итак, всё ясно', 'Однако всё ясно', 'Также всё ясно', 'Может, всё ясно'], answer: 0 },
        ],
      },
      {
        id: 's6u1l39',
        titleRu: 'Новостной стиль: navodi se',
        titleSr: 'Novinski stil',
        insight:
          'Новости любят безличное и страдательное: navodi se (указывается), saopšteno je (сообщено), dogodilo se (произошло), prema izveštaju (по сообщению). Источник прячется за формой — это и есть «объективность» жанра.',
        exercises: [
          { type: 'choice', prompt: 'U izveštaju se navodi da...', promptLang: 'sr', options: ['В отчёте указывается, что...', 'В отчёте спрашивается, что...', 'В отчёте пишу я, что...', 'В отчёте всё ясно'], answer: 0 },
          { type: 'choice', prompt: 'сообщено', promptLang: 'ru', options: ['saopšteno', 'navodi', 'dogodilo', 'prenosi'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'navodi se', ru: 'указывается' },
            { sr: 'saopšteno je', ru: 'сообщено' },
            { sr: 'dogodilo se', ru: 'произошло' },
            { sr: 'prema izveštaju', ru: 'по сообщению' },
            { sr: 'prenosi se', ru: 'передаётся' },
          ] },
          { type: 'build', ru: 'Сообщено, что происшествие произошло вчера.', sr: 'Saopšteno je da se dogodilo sinoć.', extra: ['navodi', 'prema'] },
          { type: 'blank', ru: 'По сообщению агентства...', before: '', after: ' agencije...', answer: 'Prema', options: ['Prema', 'Stoga', 'Kako'] },
          { type: 'choice', prompt: 'Nesreća se dogodila u podne.', promptLang: 'sr', options: ['Несчастный случай произошёл в полдень', 'Несчастный случай сообщён в полдень', 'В полдень будет несчастный случай', 'Несчастный случай указан в полдень'], answer: 0 },
        ],
      },
      {
        id: 's6u1l40',
        titleRu: 'Академический стиль: istraživanje',
        titleSr: 'Naučni stil',
        insight:
          'Академический текст — это термины и структура: istraživanje (исследование), metod (метод), podatak (данные), analiza (анализ), zaključak (вывод). Многие термины международные: узнали корень — поняли слово.',
        exercises: [
          { type: 'choice', prompt: 'istraživanje', promptLang: 'sr', options: ['исследование', 'изобретение', 'обучение', 'испытание'], answer: 0 },
          { type: 'choice', prompt: 'вывод', promptLang: 'ru', options: ['zaključak', 'podatak', 'metod', 'analiza'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'istraživanje', ru: 'исследование' },
            { sr: 'zaključak', ru: 'вывод' },
            { sr: 'metod', ru: 'метод' },
            { sr: 'podatak', ru: 'данные' },
            { sr: 'analiza', ru: 'анализ' },
          ] },
          { type: 'morpheme-build', ru: 'исследование', morphemes: ['istraž', 'ivanje'], extra: ['istra', 'žiti'], word: 'istraživanje' },
          { type: 'blank', ru: 'Исследование показывает, что...', before: '', after: ' pokazuje da...', answer: 'Istraživanje', options: ['Istraživanje', 'Zaključak', 'Metod'] },
          { type: 'choice', prompt: 'Na osnovu podataka zaključujemo da...', promptLang: 'sr', options: ['На основе данных заключаем, что...', 'По данным метода анализа...', 'Данные показывают вывод...', 'Метод анализа заключает...'], answer: 0 },
        ],
      },
      {
        id: 's6u1l41',
        titleRu: 'Художественный стиль: метафоры',
        titleSr: 'Književni stil',
        insight:
          'Художественная речь оживляет мир: Sunce se smeje. (Солнце улыбается.), Vetar peva. (Ветер поёт.). Метафора — это буквально «неправильное» употребление глагола, которое читатель понимает образно. Так пишут рассказы и поэзию.',
        exercises: [
          { type: 'choice', prompt: 'Sunce se smeje.', promptLang: 'sr', options: ['Солнце улыбается (метафора)', 'Солнце светит', 'Солнце садится', 'Солнце печёт'], answer: 0 },
          { type: 'choice', prompt: 'метафора', promptLang: 'ru', options: ['metafora', 'epitet', 'poređenje', 'stil'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'metafora', ru: 'метафора' },
            { sr: 'epitet', ru: 'эпитет' },
            { sr: 'poređenje', ru: 'сравнение' },
            { sr: 'slika', ru: 'образ' },
            { sr: 'stil', ru: 'стиль' },
          ] },
          { type: 'blank', ru: 'Ветер поёт в деревьях.', before: 'Vetar ', after: ' u drveću.', answer: 'peva', options: ['peva', 'duva', 'svetli'] },
          { type: 'choice', prompt: 'Vreme leti.', promptLang: 'sr', options: ['Время летит (метафора)', 'Время идёт по часам', 'Время дождливое', 'Время пришло'], answer: 0 },
          { type: 'choice', prompt: 'Reka igra u svetlu.', promptLang: 'sr', options: ['Река играет в свете (образ)', 'Река светится', 'Река течёт быстро', 'Река замерзла'], answer: 0 },
        ],
      },
      {
        id: 's6u1l42',
        titleRu: 'Жаргон и молодёжный стиль',
        titleSr: 'Žargon',
        insight:
          'Жаргон — маркер «своих»: kul (круто), fora (прикол), keš (бабло), fazon (типа/прикол), ćeif (кайф). Понимать его нужно обязательно, использовать — осторожно: не к месту он звучит нелепо.',
        exercises: [
          { type: 'choice', prompt: 'keš', promptLang: 'sr', options: ['бабло (деньги)', 'кэшбэк', 'кефир', 'карта'], answer: 0 },
          { type: 'choice', prompt: 'круто (разг.)', promptLang: 'ru', options: ['kul', 'keš', 'fora', 'ćeif'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kul', ru: 'круто' },
            { sr: 'fora', ru: 'прикол' },
            { sr: 'keš', ru: 'бабло' },
            { sr: 'fazon', ru: 'типа/прикол' },
            { sr: 'ćeif', ru: 'кайф' },
          ] },
          { type: 'blank', ru: 'Это прикол, братан!', before: 'To je ', after: ', brate!', answer: 'fora', options: ['fora', 'keš', 'ćeif'] },
          { type: 'choice', prompt: 'Nemaš keša?', promptLang: 'sr', options: ['Нет бабла?', 'Нет кайфа?', 'Нет прикола?', 'Нет времени?'], answer: 0 },
          { type: 'choice', prompt: 'Žurka je bila čist ćeif.', promptLang: 'sr', options: ['Вечеринка была чистый кайф', 'Вечеринка была дорогой', 'Вечеринка была скучной', 'Вечеринка была приколом'], answer: 0 },
        ],
      },
      {
        id: 's6u1l43',
        titleRu: 'Балканизмы: merak, sevdah',
        titleSr: 'Balkanizmi',
        insight:
          'Некоторые слова не переводятся одним русским словом: merak — смесь удовольствия и неги («кайфовать»), sevdah — тоска-любовь, kasaba — старый базарный городок. Это слова-культурные коды Балкан.',
        exercises: [
          { type: 'choice', prompt: 'merak', promptLang: 'sr', options: ['кайф/удовольствие', 'тоска', 'работа', 'забота'], answer: 0 },
          { type: 'choice', prompt: 'тоска-любовь', promptLang: 'ru', options: ['sevdah', 'merak', 'kasaba', 'kaldrma'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'merak', ru: 'кайф/удовольствие' },
            { sr: 'sevdah', ru: 'тоска-любовь' },
            { sr: 'kasaba', ru: 'базарный городок' },
            { sr: 'kaldrma', ru: 'брусчатка' },
            { sr: 'fijaker', ru: 'фиакр' },
          ] },
          { type: 'blank', ru: 'Пьём кофе с удовольствием.', before: 'Pijemo kafu s ', after: '.', answer: 'merakom', options: ['merakom', 'sevdahom', 'kaldrmom'] },
          { type: 'choice', prompt: 'Ulica je kaldrmisana.', promptLang: 'sr', options: ['Улица вымощена брусчаткой', 'Улица асфальтирована', 'Улица грязная', 'Улица узкая'], answer: 0 },
          { type: 'choice', prompt: 'Sevdah je težak.', promptLang: 'sr', options: ['Севдах тяжёл (тоска-любовь)', 'Кайф тяжёл', 'Город тяжёл', 'Кофе горький'], answer: 0 },
        ],
      },
      {
        id: 's6u1l44',
        titleRu: 'Практика: смена регистра',
        titleSr: 'Vežba: menjanje registra',
        insight:
          'Высший пилотаж — сказать одну мысль в трёх регистрах: Keš je kul. (разг.) → Novac je dobar. (нейтр.) → Sredstva su zadovoljavajuća. (форм.). Тренируйте переключение — оно отличает B2 от B1.',
        exercises: [
          { type: 'transform', sr: 'Keš je kul.', ru: 'Бабло — круто.', instruction: 'Скажите нейтрально', options: ['Novac je dobar.', 'Sredstva su odlična.', 'Keš je super.'], answer: 0 },
          { type: 'transform', sr: 'Ajde, brate!', ru: 'Давай, братан!', instruction: 'Скажите вежливо', options: ['Hajde, molim vas.', 'Ajde, gospodine!', 'Idemo, care!'], answer: 0 },
          { type: 'transform', sr: 'Faca je stigla.', ru: 'Чел пришёл.', instruction: 'Скажите официально', options: ['Gospodin je stigao.', 'Čovek je došao kući.', 'Klinac je stigao.'], answer: 0 },
          { type: 'transform', sr: 'Gospodin želi da obavesti javnost.', ru: 'Господин хочет уведомить общественность.', instruction: 'Скажите разговорно', options: ['On hoće da kaže svima.', 'Gospodin izjavljuje.', 'On saopštava vest.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kul → dobar', ru: 'круто → хорошо' },
            { sr: 'keš → novac', ru: 'бабло → деньги' },
            { sr: 'faca → gospodin', ru: 'чел → господин' },
            { sr: 'ajde → molim vas', ru: 'давай → прошу' },
            { sr: 'bre → izvinite', ru: 'эй → извините' },
          ] },
          { type: 'choice', prompt: 'Какой вариант подходит для делового письма?', promptLang: 'ru', options: ['Poštovani, želim da vas obavestim...', 'Ćao, brate, evo ti vest...', 'Ajde, care, proveri ovo...', 'Keš stigao, fora!'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's6u4',
    titleRu: 'Беглость B2',
    titleSr: 'B1 plus: tečnost',
    icon: 'Feather',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Фразеологизмы — ключ к беглости',
        paragraphs: [
          'Фразеологизмы нельзя переводить по словам: biti u oblacima (быть в облаках = витать в облаках), držati fige (держать фиги = держать кулаки), pasti s Marsa (упасть с Марса = свалиться с луны). Многие совпадают с русскими по образу — используйте это.',
          'Понимание фразеологизмов отличает «понимаю по словам» от «понимаю по-настоящему»: в разговорном сербском они встречаются постоянно.',
        ],
        examples: [
          { sr: 'Uvek si u oblacima!', ru: 'Ты вечно витаешь в облаках!' },
          { sr: 'Držim ti fige!', ru: 'Держу за тебя кулаки!' },
          { sr: 'Pao si s Marsa?', ru: 'Ты свалился с луны?' },
        ],
      },
      {
        heading: 'Связки разговорной речи',
        paragraphs: [
          'Связки ukratko (короче), zapravo (на самом деле), doduše (впрочем), usput (кстати) делают речь живой и связной. Они заполняют паузы и показывают отношение говорящего к мысли.',
          'В дискуссии работают формулы: Slažem se. (Согласен.), Ne slažem se. (Не согласен.), U pravu si. (Ты прав.), Daj argumente. (Давай аргументы.).',
        ],
        examples: [
          { sr: 'Ukratko, moramo da odlučimo.', ru: 'Короче, нам нужно решить.' },
          { sr: 'Zapravo, nisam siguran.', ru: 'На самом деле я не уверен.' },
          { sr: 'Usput, gde je Ana?', ru: 'Кстати, где Ана?' },
        ],
      },
    ],
    lessons: [
      {
        id: 's6u1l45',
        titleRu: 'Фразеологизмы 1: u oblacima',
        titleSr: 'Frazeologizmi 1',
        insight:
          'Фразеологизмы держатся на образе, а не на букве: biti u oblacima (быть в облаках) = витать в облаках, spavati kao klinka (спать как пацан) = спать как младенец. Образ часто совпадает с русским — этим пользуйтесь.',
        exercises: [
          { type: 'choice', prompt: 'biti u oblacima', promptLang: 'sr', options: ['витать в облаках', 'летать на самолёте', 'смотреть на небо', 'быть счастливым'], answer: 0 },
          { type: 'choice', prompt: 'держать кулаки', promptLang: 'ru', options: ['držati fige', 'imati živaca', 'biti u oblacima', 'držati reč'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'biti u oblacima', ru: 'витать в облаках' },
            { sr: 'imati živaca', ru: 'иметь нервы' },
            { sr: 'baciti se u posao', ru: 'взяться за работу' },
            { sr: 'spavati kao klinka', ru: 'спать как младенец' },
            { sr: 'držati fige', ru: 'держать кулаки' },
          ] },
          { type: 'blank', ru: 'Ты вечно витаешь в облаках!', before: 'Uvek si u ', after: '!', answer: 'oblacima', options: ['oblacima', 'klinka', 'poslu'] },
          { type: 'choice', prompt: 'Držim ti fige za ispit!', promptLang: 'sr', options: ['Держу за тебя кулаки на экзамене!', 'Даю тебе экзамен!', 'Помогаю тебе с экзаменом!', 'Жду тебя после экзамена!'], answer: 0 },
          { type: 'choice', prompt: 'Nemaš živaca za ovo.', promptLang: 'sr', options: ['У тебя нет нервов на это', 'У тебя нет времени на это', 'У тебя нет сил на это', 'У тебя нет желания'], answer: 0 },
        ],
      },
      {
        id: 's6u1l46',
        titleRu: 'Фразеологизмы 2: pasti s Marsa',
        titleSr: 'Frazeologizmi 2',
        insight:
          'Второй набор образов: pasti s Marsa (упасть с Марса) = свалиться с луны, imati veze (иметь связи), ići na živce (идти на нервы) = действовать на нервы. Образы гиперболизированы — так и запоминаются.',
        exercises: [
          { type: 'choice', prompt: 'pasti s Marsa', promptLang: 'sr', options: ['свалиться с луны', 'упасть с неба', 'прилететь с Марса', 'потеряться'], answer: 0 },
          { type: 'choice', prompt: 'иметь связи', promptLang: 'ru', options: ['imati veze', 'imati živaca', 'ići na živce', 'imati sreće'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pasti s Marsa', ru: 'свалиться с луны' },
            { sr: 'imati veze', ru: 'иметь связи' },
            { sr: 'ići na živce', ru: 'действовать на нервы' },
            { sr: 'imati sreće', ru: 'иметь удачу' },
            { sr: 'pasti mi je na pamet', ru: 'прийти в голову' },
          ] },
          { type: 'blank', ru: 'Ты что, свалился с луны?', before: 'Jesi ti pao s ', after: '?', answer: 'Marsa', options: ['Marsa', 'neba', 'oblaka'] },
          { type: 'choice', prompt: 'On ima veze u gradu.', promptLang: 'sr', options: ['У него есть связи в городе', 'Он ездит по городу', 'Он знает город', 'Он живёт в городе'], answer: 0 },
          { type: 'choice', prompt: 'Prestani, ideš mi na živce!', promptLang: 'sr', options: ['Хватит, ты действуешь мне на нервы!', 'Хватит, ты идёшь без меня!', 'Хватит, мне на нервы!', 'Продолжай, мне нравится!'], answer: 0 },
        ],
      },
      {
        id: 's6u1l47',
        titleRu: 'Связки речи: ukratko, zapravo',
        titleSr: 'Veze u govoru',
        insight:
          'Связки — смазка живой речи: ukratko (короче), zapravo (на самом деле), doduše (впрочем), usput (кстати). Они показывают, как мысль соотносится с предыдущей, и делают вас понятнее для слушателя.',
        exercises: [
          { type: 'choice', prompt: 'ukratko', promptLang: 'sr', options: ['короче', 'на самом деле', 'кстати', 'впрочем'], answer: 0 },
          { type: 'choice', prompt: 'кстати', promptLang: 'ru', options: ['usput', 'ukratko', 'zapravo', 'doduše'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ukratko', ru: 'короче' },
            { sr: 'zapravo', ru: 'на самом деле' },
            { sr: 'doduše', ru: 'впрочем' },
            { sr: 'usput', ru: 'кстати' },
            { sr: 'na primer', ru: 'например' },
          ] },
          { type: 'blank', ru: 'Короче, нам нужно решить.', before: '', after: ', moramo da odlučimo.', answer: 'Ukratko', options: ['Ukratko', 'Usput', 'Doduše'] },
          { type: 'choice', prompt: 'Zapravo, nisam siguran.', promptLang: 'sr', options: ['На самом деле я не уверен', 'Короче, я не уверен', 'Кстати, я не уверен', 'Впрочем, я уверен'], answer: 0 },
          { type: 'choice', prompt: 'Usput, gde je Ana?', promptLang: 'sr', options: ['Кстати, где Ана?', 'Короче, где Ана?', 'На самом деле, где Ана?', 'Впрочем, где Ана?'], answer: 0 },
        ],
      },
      {
        id: 's6u1l48',
        titleRu: 'Аргументы za i protiv',
        titleSr: 'Argumenti za i protiv',
        insight:
          'Дискуссия — это формулы: Slažem se. (Согласен.), Ne slažem se. (Не согласен.), U pravu si. (Ты прав.), Daj argumente. (Давай аргументы.). Зная формулы, вы можете спорить на B2 даже с простой лексикой.',
        exercises: [
          { type: 'choice', prompt: 'argument', promptLang: 'sr', options: ['аргумент', 'документ', 'монумент', 'комментарий'], answer: 0 },
          { type: 'choice', prompt: 'оспорить', promptLang: 'ru', options: ['osporiti', 'složiti se', 'protivrečiti', 'argumentovati'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'argument', ru: 'аргумент' },
            { sr: 'složiti se', ru: 'согласиться' },
            { sr: 'osporiti', ru: 'оспорить' },
            { sr: 'protivrečiti', ru: 'противоречить' },
            { sr: 'u pravu si', ru: 'ты прав' },
          ] },
          { type: 'blank', ru: 'Я с тобой не согласен.', before: 'Ne ', after: ' se s tobom.', answer: 'slažem', options: ['slažem', 'osporavam', 'pravim'] },
          { type: 'choice', prompt: 'U pravu si, ali...', promptLang: 'sr', options: ['Ты прав, но...', 'Ты не прав, но...', 'Ты прав, и всё!', 'Ты спрашиваешь, но...'], answer: 0 },
          { type: 'build', ru: 'Дай мне аргументы.', sr: 'Daj mi argumente.', extra: ['složi', 'prav'] },
        ],
      },
      {
        id: 's6u1l49',
        titleRu: 'Резюме: sažetak i poenta',
        titleSr: 'Sažetak',
        insight:
          'Резюме — жанр со своими словами: sažetak (резюме), poenta (суть), zaključiti (заключить), ukratko (короче). Умение сказать «ukratko: ...» — признак того, что вы поняли текст по-настоящему.',
        exercises: [
          { type: 'choice', prompt: 'sažetak', promptLang: 'sr', options: ['резюме/краткое содержание', 'сжатие', 'сложение', 'содержание книги'], answer: 0 },
          { type: 'choice', prompt: 'суть (poenta)', promptLang: 'ru', options: ['poenta', 'sažetak', 'zaključak', 'tema'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sažetak', ru: 'резюме' },
            { sr: 'poenta', ru: 'суть' },
            { sr: 'zaključiti', ru: 'заключить' },
            { sr: 'glavni', ru: 'главный' },
            { sr: 'ukratko', ru: 'короче' },
          ] },
          { type: 'blank', ru: 'Суть в том, что...', before: '', after: ' je u tome da...', answer: 'Poenta', options: ['Poenta', 'Sažetak', 'Tema'] },
          { type: 'build', ru: 'Короче: всё было хорошо.', sr: 'Ukratko: sve je bilo dobro.', extra: ['poenta', 'sažetak'] },
          { type: 'choice', prompt: 'Zaključili smo da je plan dobar.', promptLang: 'sr', options: ['Мы заключили, что план хороший', 'Мы решили, что план плохой', 'Мы спросили о плане', 'Мы рассказали о плане'], answer: 0 },
        ],
      },
      {
        id: 's6u1l50',
        titleRu: 'Нюансы: ironija, aluzija',
        titleSr: 'Ironija i aluzija',
        insight:
          'На B2 важно слышать нюансы: ironija (ирония — сказать наоборот), aluzija (аллюзия — намёк), eufemizam (эвфемизм — смягчённое слово). Это уровень, где язык работает «между строк».',
        exercises: [
          { type: 'choice', prompt: 'ironija', promptLang: 'sr', options: ['ирония', 'аллюзия', 'эвфемизм', 'метафора'], answer: 0 },
          { type: 'choice', prompt: 'намёк', promptLang: 'ru', options: ['aluzija', 'ironija', 'eufemizam', 'argument'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ironija', ru: 'ирония' },
            { sr: 'aluzija', ru: 'аллюзия/намёк' },
            { sr: 'eufemizam', ru: 'эвфемизм' },
            { sr: 'sarkazam', ru: 'сарказм' },
            { sr: 'vic', ru: 'шутка' },
          ] },
          { type: 'blank', ru: 'Это была чистая ирония.', before: 'To je bila čista ', after: '.', answer: 'ironija', options: ['ironija', 'aluzija', 'istina'] },
          { type: 'choice', prompt: '«Genijalno» — rekao je ironično.', promptLang: 'sr', options: ['«Гениально», — сказал он с иронией', '«Гениально», — сказал он серьёзно', '«Гениально», — сказал он радостно', '«Гениально», — спросил он'], answer: 0 },
          { type: 'choice', prompt: 'Aludirao je na problem.', promptLang: 'sr', options: ['Он намекнул на проблему', 'Он решил проблему', 'Он спросил о проблеме', 'Он пошутил о проблеме'], answer: 0 },
        ],
      },
      {
        id: 's6u1l51',
        titleRu: 'Ekavica/ijekavica: финальная тренировка',
        titleSr: 'Ekavica/ijekavica: završna vežba',
        insight:
          'Финальная тренировка двух стандартов: узнавайте «ije» мгновенно и не пугайтесь его в тексте. Хорошая проверка — читать хорватскую прессу и понимать 90% без словаря.',
        exercises: [
          { type: 'minimal-pair', ru: 'молоко (ijekavica)', options: ['mlijeko', 'mleko'], answer: 0 },
          { type: 'minimal-pair', ru: 'время (ekavica)', options: ['vreme', 'vrijeme'], answer: 0 },
          { type: 'transform', sr: 'Dete vidi pticu.', ru: 'Ребёнок видит птицу.', instruction: 'Скажите на ijekavica', options: ['Dijete vidi pticu.', 'Dete vidi pticu.', 'Djete vidi pticu.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'snijeg — sneg', ru: 'снег' },
            { sr: 'cvijet — cvet', ru: 'цветок' },
            { sr: 'riječ — reč', ru: 'слово' },
            { sr: 'bijel — beo', ru: 'белый' },
            { sr: 'vijek — vek', ru: 'век' },
          ] },
          { type: 'blank', ru: 'Время — деньги. (ijek.)', before: '', after: ' je novac.', answer: 'Vrijeme', options: ['Vrijeme', 'Vreme', 'Vrme'] },
          { type: 'choice', prompt: 'Ljeto je najtoplije godišnje doba.', promptLang: 'sr', options: ['Лето — самое тёплое время года', 'Лето — самое холодное время', 'Весна — самое тёплое время', 'Лето длится год'], answer: 0 },
        ],
      },
      {
        id: 's6u1l52',
        titleRu: 'Итог модуля',
        titleSr: 'Kraj modula',
        insight:
          'Модуль пройден: вы читаете оба стандарта, разбираете слова на морфемы и переключаете регистры. Это и есть B2: не «знать больше слов», а управлять языком как системой.',
        exercises: [
          { type: 'morpheme-build', ru: 'незабываемый', morphemes: ['ne', 'zaborav', 'ljiv'], extra: ['nez', 'abor', 'nost'], word: 'nezaboravljiv' },
          { type: 'minimal-pair', ru: 'лекарство (ijekavica)', options: ['lijek', 'lek'], answer: 0 },
          { type: 'transform', sr: 'Možeš li da dođeš?', ru: 'Можешь прийти?', instruction: 'Сделайте формально (Vi + kondicional)', options: ['Bih li mogli da dođete?', 'Možeš li da dođeš, molim?', 'Hoćeš li doći?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'u oblacima', ru: 'в облаках' },
            { sr: 'držati fige', ru: 'держать кулаки' },
            { sr: 'ukratko', ru: 'короче' },
            { sr: 'međutim', ru: 'однако' },
            { sr: 'sažetak', ru: 'резюме' },
          ] },
          { type: 'choice', prompt: 'Ukratko: sve je jasno.', promptLang: 'sr', options: ['Короче: всё ясно', 'Кстати: всё ясно', 'Впрочем: всё ясно', 'Однако: всё ясно'], answer: 0 },
          { type: 'blank', ru: 'Поэтому мы заключаем, что...', before: '', after: ' zaključujemo da...', answer: 'Stoga', options: ['Stoga', 'Usput', 'Zapravo'] },
        ],
      },
    ],
  },
];
