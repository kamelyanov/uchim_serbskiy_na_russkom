import type { Theme } from '../types';

// Section 2 — Модуль 3 (A1→A2): «Презент и падежная машина».
// Ось: три спряжения (тематические гласные a/e/i), da+prezent, li, ne/ni-ряд;
// затем 7 падежей как система с дельтой от русского. Идентификаторы уроков
// сохранены (s2u1l1…l25), чтобы не ломать прогресс.

export const section2Units: Theme[] = [
  {
    id: 's2u1',
    titleRu: 'Презент: три спряжения',
    titleSr: 'Prezent: tri spreženja',
    icon: 'Languages',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Три спряжения и тематические гласные',
        paragraphs: [
          'a-спряжение (čitati → čitam, čitaš, čita), i-спряжение (učiti → učim, učiš, uči), e-спряжение (jesti → jedem, jedeš, jede).',
          'Тематическая гласная видна в окончании 1-го лица мн.ч.: čitamo (a), učimo (i), jedemo (e).',
        ],
        examples: [
          { sr: 'čitam, čitaš, čita', ru: 'читаю, читаешь, читает' },
          { sr: 'učim, učiš, uči', ru: 'учу, учишь, учит' },
          { sr: 'jedem, jedeš, jede', ru: 'ем, ешь, ест' },
          { sr: 'pijem, piješ, pije', ru: 'пью, пьёшь, пьёт' },
        ],
      },
      {
        heading: 'da + презент вместо инфинитива',
        paragraphs: [
          'Сербский предпочитает конструкцию «da + презент» инфинитиву: hoću da čitam = «хочу читать» (буквально: хочу, чтобы я читал).',
          'После mogu/moram/volim — та же конструкция: mogu da idem, moram da učim.',
        ],
        examples: [
          { sr: 'Hoću da čitam.', ru: 'Я хочу читать.' },
          { sr: 'Mogu da idem.', ru: 'Я могу идти.' },
          { sr: 'Volim da učim.', ru: 'Я люблю учиться.' },
        ],
      },
      {
        heading: 'Вопрос li и отрицание ne/ni',
        paragraphs: [
          'Вопрос: «Da li + фраза?» или глагол + li: Čitaš li? = Da li čitaš?',
          'Отрицание: ne перед глаголом (ne čitam). Усиленное «ничто/никогда»: ništa, nikad — с двойным отрицанием: Ne čitam ništa.',
        ],
        examples: [
          { sr: 'Čitaš li knjigu?', ru: 'Ты читаешь книгу?' },
          { sr: 'Ne čitam.', ru: 'Я не читаю.' },
          { sr: 'Ne razumem ništa.', ru: 'Я ничего не понимаю.' },
          { sr: 'Nikad ne idem.', ru: 'Я никогда не хожу.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's2u1l1',
        titleRu: 'Три спряжения: маркер -ati/-iti/-ti',
        titleSr: 'Tri spreženja',
        insight:
          'Спряжение определяется тематической гласной: a (čitati), i (učiti), e (jesti, piti). Она же видна в окончании «мы»: čitamo, učimo, jedemo. Одна гласная — и ты знаешь все формы глагола.',
        exercises: [
          { type: 'choice', prompt: 'Какое спряжение у «čitati»?', promptLang: 'ru', options: ['a-спряжение', 'i-спряжение', 'e-спряжение'], answer: 0 },
          { type: 'choice', prompt: 'Какое спряжение у «učiti»?', promptLang: 'ru', options: ['i-спряжение', 'a-спряжение', 'e-спряжение'], answer: 0 },
          { type: 'choice', prompt: 'Какое спряжение у «jesti»?', promptLang: 'ru', options: ['e-спряжение', 'a-спряжение', 'i-спряжение'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitamo', ru: 'мы читаем (a)' },
            { sr: 'učimo', ru: 'мы учим (i)' },
            { sr: 'jedemo', ru: 'мы едим (e)' },
            { sr: 'pijemo', ru: 'мы пьём (e)' },
          ] },
          { type: 'morpheme-build', ru: 'Я читаю', morphemes: ['čit', 'am'], extra: ['im', 'em'], word: 'čitam' },
          { type: 'minimal-pair', ru: 'Мы учим', options: ['učimo', 'učamo'], answer: 0 },
        ],
      },
      {
        id: 's2u1l2',
        titleRu: 'a-спряжение: čitati',
        titleSr: 'A-spreženje',
        insight:
          'a-спряжение — самое простое: основа + am/aš/a. «čitam, čitaš, čita» — читаю, читаешь, читает. Русское «читать» — тот же корень: čit- = чит-.',
        exercises: [
          { type: 'blank', ru: 'Я читаю книгу.', before: 'Ja ', after: ' knjigu.', answer: 'čitam', options: ['čitam', 'čitaš', 'čita'] },
          { type: 'blank', ru: 'Ты читаешь.', before: 'Ti ', after: '.', answer: 'čitaš', options: ['čitam', 'čitaš', 'čita'] },
          { type: 'choice', prompt: 'Ona čita knjigu', promptLang: 'sr', options: ['Она читает книгу', 'Я читаю книгу', 'Ты читаешь книгу', 'Она читала книгу'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitam', ru: 'я читаю' },
            { sr: 'čitaš', ru: 'ты читаешь' },
            { sr: 'čita', ru: 'он/она читает' },
            { sr: 'znam', ru: 'я знаю (a-спр.)' },
          ] },
          { type: 'build', ru: 'Я читаю книгу.', sr: 'Ja čitam knjigu.', extra: ['čitaš', 'pišem'] },
          { type: 'transform', sr: 'Ja čitam knjigu.', ru: 'Я читаю книгу.', instruction: 'Сделайте отрицание', options: ['Ja ne čitam knjigu.', 'Ja nečitam knjigu.', 'Ja čitam ne knjigu.'], answer: 0 },
        ],
      },
      {
        id: 's2u1l3',
        titleRu: 'i-спряжение: učiti',
        titleSr: 'I-spreženje',
        insight:
          'i-спряжение: основа + im/iš/i — učim, učiš, uči. Сравни с русским «учить»: тот же корень uč-, та же логика, только окончания другие.',
        exercises: [
          { type: 'blank', ru: 'Я учу сербский.', before: 'Ja ', after: ' srpski.', answer: 'učim', options: ['učim', 'učiš', 'uči'] },
          { type: 'blank', ru: 'Ты учишь.', before: 'Ti ', after: '.', answer: 'učiš', options: ['učim', 'učiš', 'uči'] },
          { type: 'choice', prompt: 'On uči srpski', promptLang: 'sr', options: ['Он учит сербский', 'Я учу сербский', 'Ты учишь сербский', 'Он учил сербский'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'učim', ru: 'я учу' },
            { sr: 'učiš', ru: 'ты учишь' },
            { sr: 'uči', ru: 'он/она учит' },
            { sr: 'govorim', ru: 'я говорю (i-спр.)' },
          ] },
          { type: 'build', ru: 'Я говорю по-сербски.', sr: 'Ja govorim srpski.', extra: ['govoriš', 'učim'] },
          { type: 'morpheme-build', ru: 'Ты говоришь', morphemes: ['govor', 'iš'], extra: ['am', 'aš'], word: 'govoriš' },
        ],
      },
      {
        id: 's2u1l4',
        titleRu: 'e-спряжение: jesti и piti',
        titleSr: 'E-spreženje',
        insight:
          'e-спряжение: jedem, jedeš, jede; pijem, piješ, pije. Корень jed- = русское «ед-» (ем, ешь), pi- = «пи-» (пью). Обрати внимание: окончание -em, а не -am/-im.',
        exercises: [
          { type: 'blank', ru: 'Я ем хлеб.', before: 'Ja ', after: ' hleb.', answer: 'jedem', options: ['jedem', 'jedeš', 'jede'] },
          { type: 'blank', ru: 'Ты пьёшь воду.', before: 'Ti ', after: ' vodu.', answer: 'piješ', options: ['pijem', 'piješ', 'pije'] },
          { type: 'choice', prompt: 'On jede hleb', promptLang: 'sr', options: ['Он ест хлеб', 'Я ем хлеб', 'Он пьёт хлеб', 'Ты ешь хлеб'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'jedem', ru: 'я ем' },
            { sr: 'jedeš', ru: 'ты ешь' },
            { sr: 'pijem', ru: 'я пью' },
            { sr: 'piješ', ru: 'ты пьёшь' },
          ] },
          { type: 'build', ru: 'Я пью воду.', sr: 'Ja pijem vodu.', extra: ['piješ', 'hleb'] },
          { type: 'minimal-pair', ru: 'Я ем', options: ['jedem', 'jedam'], answer: 0 },
        ],
      },
      {
        id: 's2u1l5',
        titleRu: 'da + презент',
        titleSr: 'Da + prezent',
        insight:
          'Сербский обходит инфинитив конструкцией «da + презент»: hoću da čitam — буквально «хочу, чтобы я читал». После hoću/mogu/moram/volim всегда da + форма презента.',
        exercises: [
          { type: 'choice', prompt: 'Я хочу читать', promptLang: 'ru', options: ['Hoću da čitam', 'Hoću čitati', 'Hoću da čitaš', 'Hoću čitam'], answer: 0 },
          { type: 'choice', prompt: 'Mogu da idem', promptLang: 'sr', options: ['Я могу идти', 'Я хочу идти', 'Ты можешь идти', 'Я должен идти'], answer: 0 },
          { type: 'blank', ru: 'Я люблю учиться.', before: 'Volim ', after: ' učim.', answer: 'da', options: ['da', 'li', 'ne'] },
          { type: 'match', pairs: [
            { sr: 'hoću da čitam', ru: 'хочу читать' },
            { sr: 'mogu da idem', ru: 'могу идти' },
            { sr: 'moram da učim', ru: 'должен учиться' },
            { sr: 'volim da pijem', ru: 'люблю пить' },
          ] },
          { type: 'build', ru: 'Я хочу пить.', sr: 'Hoću da pijem.', extra: ['piješ', 'mogu'] },
          { type: 'transform', sr: 'Hoću da čitam.', ru: 'Я хочу читать.', instruction: 'Сделайте отрицание', options: ['Neću da čitam.', 'Ne hoću da čitam.', 'Hoću ne da čitam.'], answer: 0 },
        ],
      },
      {
        id: 's2u1l6',
        titleRu: 'Вопрос: li',
        titleSr: 'Pitanje: li',
        insight:
          'Два способа задать вопрос: «Da li čitaš?» и «Čitaš li?» — оба правильные. Частица li — та же русская «ли»: «читаешь ли?». Никакой перестановки слов не нужно.',
        exercises: [
          { type: 'transform', sr: 'Ti čitaš knjigu.', ru: 'Ты читаешь книгу.', instruction: 'Сделайте вопрос', options: ['Da li čitaš knjigu?', 'Čitaš da li knjigu?', 'Da čitaš li knjigu?'], answer: 0 },
          { type: 'choice', prompt: 'Čitaš li knjigu?', promptLang: 'sr', options: ['Ты читаешь книгу?', 'Ты не читаешь книгу', 'Я читаю книгу?', 'Она читает книгу?'], answer: 0 },
          { type: 'blank', ru: 'Ты говоришь по-сербски?', before: 'Da li ', after: ' srpski?', answer: 'govoriš', options: ['govorim', 'govoriš', 'govori'] },
          { type: 'match', pairs: [
            { sr: 'da li', ru: 'ли (в начале)' },
            { sr: 'čitaš li', ru: 'читаешь ли' },
            { sr: 'govoriš li', ru: 'говоришь ли' },
            { sr: 'razumeš li', ru: 'понимаешь ли' },
          ] },
          { type: 'build', ru: 'Ты понимаешь?', sr: 'Da li razumeš?', extra: ['razumem', 'govoriš'] },
          { type: 'minimal-pair', ru: 'Ты пьёшь?', options: ['Piješ li?', 'Pijem li?'], answer: 0 },
        ],
      },
      {
        id: 's2u1l7',
        titleRu: 'ne и ni-ряд: ništa, nikad',
        titleSr: 'Ne i ni-raд',
        insight:
          'В сербском, как в русском, двойное отрицание — норма: «Ne razumem ništa» = «Я ничего не понимаю» (буквально: не понимаю ничего). ni-ряд: ništa (ничто), nikad (никогда), niko (никто).',
        exercises: [
          { type: 'choice', prompt: 'Я ничего не понимаю', promptLang: 'ru', options: ['Ne razumem ništa', 'Razumem ništa', 'Ne razumem nešto', 'Ništa razumem'], answer: 0 },
          { type: 'choice', prompt: 'Nikad ne idem', promptLang: 'sr', options: ['Я никогда не хожу', 'Я всегда хожу', 'Я никогда хожу', 'Я не иду'], answer: 0 },
          { type: 'blank', ru: 'Я не читаю.', before: 'Ja ', after: ' čitam.', answer: 'ne', options: ['ne', 'ni', 'da'] },
          { type: 'match', pairs: [
            { sr: 'ništa', ru: 'ничто' },
            { sr: 'nikad', ru: 'никогда' },
            { sr: 'niko', ru: 'никто' },
            { sr: 'nešto', ru: 'что-то' },
          ] },
          { type: 'build', ru: 'Я ничего не знаю.', sr: 'Ne znam ništa.', extra: ['nešto', 'razumem'] },
          { type: 'transform', sr: 'Ja znam nešto.', ru: 'Я знаю что-то.', instruction: 'Замените на «ничего не знаю»', options: ['Ne znam ništa.', 'Znam ništa.', 'Ne znam nešto.'], answer: 0 },
        ],
      },
      {
        id: 's2u1l8',
        titleRu: 'Множественное число: mi, vi, oni',
        titleSr: 'Množina',
        insight:
          'Множественное число: -amo/-imo/-emo (мы), -ate/-ite/-ete (вы), -aju/-e (они): čitamo, čitate, čitaju. «Они» в a-спряжении — -aju, в i/e — -e: uče, jedu.',
        exercises: [
          { type: 'blank', ru: 'Мы читаем.', before: 'Mi ', after: '.', answer: 'čitamo', options: ['čitam', 'čitamo', 'čitaju'] },
          { type: 'blank', ru: 'Вы учите.', before: 'Vi ', after: '.', answer: 'učite', options: ['učiš', 'učite', 'uče'] },
          { type: 'choice', prompt: 'Oni čitaju knjigu', promptLang: 'sr', options: ['Они читают книгу', 'Мы читаем книгу', 'Вы читаете книгу', 'Он читает книгу'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitamo', ru: 'мы читаем' },
            { sr: 'čitate', ru: 'вы читаете' },
            { sr: 'čitaju', ru: 'они читают' },
            { sr: 'jedu', ru: 'они едят' },
          ] },
          { type: 'build', ru: 'Мы учим сербский.', sr: 'Mi učimo srpski.', extra: ['učite', 'uče'] },
          { type: 'minimal-pair', ru: 'Они едят', options: ['jedu', 'jede'], answer: 0 },
        ],
      },
      {
        id: 's2u1l9',
        titleRu: 'Возвратные глаголы в презенте',
        titleSr: 'Povratni glagoli u prezentu',
        insight:
          'Возвратные глаголы спрягаются обычно, а se идёт отдельно: učim se (учусь), bavim se (занимаюсь), zovem se (называюсь). Сравни: učim srpski (учу сербский) vs učim se (учусь).',
        exercises: [
          { type: 'blank', ru: 'Я учусь сербскому.', before: 'Ja ', after: ' srpskom.', answer: 'učim se', options: ['učim se', 'učim', 'uči se'] },
          { type: 'choice', prompt: 'Bavim se sportom', promptLang: 'sr', options: ['Я занимаюсь спортом', 'Я смотрю спорт', 'Я играю в спорт', 'Ты занимаешься спортом'], answer: 0 },
          { type: 'choice', prompt: 'Какая разница?', promptLang: 'ru', options: ['učim srpski — учу сербский; učim se — учусь', 'učim srpski — учусь; učim se — учу сербский', 'разницы нет'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'učim se', ru: 'я учусь' },
            { sr: 'bavim se', ru: 'я занимаюсь' },
            { sr: 'zovem se', ru: 'меня зовут' },
            { sr: 'učim', ru: 'я учу (что-то)' },
          ] },
          { type: 'build', ru: 'Я занимаюсь спортом.', sr: 'Bavim se sportom.', extra: ['učim', 'zovem'] },
          { type: 'build', ru: 'Меня зовут Анна.', sr: 'Zovem se Ana.', extra: ['zoveš', 'Marko'] },
        ],
      },
      {
        id: 's2u1l10',
        titleRu: 'Презент: смешанная практика',
        titleSr: 'Prezent: mešano',
        insight:
          'Собери всё вместе: тематическая гласная + личное окончание + da/li/ne. Одна система на сотни глаголов — дальше это автоматизм.',
        exercises: [
          { type: 'blank', ru: 'Я говорю.', before: 'Ja ', after: '.', answer: 'govorim', options: ['govorim', 'govoram', 'govorem'] },
          { type: 'blank', ru: 'Ты читаешь?', before: 'Da li ', after: '?', answer: 'čitaš', options: ['čitam', 'čitaš', 'čita'] },
          { type: 'transform', sr: 'Mi učimo srpski.', ru: 'Мы учим сербский.', instruction: 'Сделайте «они»', options: ['Oni uče srpski.', 'Oni učaju srpski.', 'Oni učimo srpski.'], answer: 0 },
          { type: 'choice', prompt: 'Ne razumem ništa', promptLang: 'sr', options: ['Я ничего не понимаю', 'Я всё понимаю', 'Ты ничего не понимаешь', 'Я что-то понимаю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pijem', ru: 'я пью' },
            { sr: 'jedemo', ru: 'мы едим' },
            { sr: 'govoriš', ru: 'ты говоришь' },
            { sr: 'čitaju', ru: 'они читают' },
          ] },
          { type: 'build', ru: 'Я люблю читать книги.', sr: 'Volim da čitam knjige.', extra: ['knjigu', 'čitaš'] },
          { type: 'morpheme-build', ru: 'Мы говорим', morphemes: ['govor', 'imo'], extra: ['amo', 'emo'], word: 'govorimo' },
        ],
      },
    ],
  },
  {
    id: 's2u2',
    titleRu: 'Падежная машина',
    titleSr: 'Padežna mašina',
    icon: 'Boxes',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Семь падежей — та же система, что в русском',
        paragraphs: [
          'Nominativ — ko? šta? (кто? что?) · Genitiv — koga? čega? (кого? чего?) · Dativ — kome? čemu? (кому? чему?)',
          'Akuzativ — koga? šta? (кого? что?) · Vokativ — обращение (Petre! Majko!) · Instrumental — s kim? s čim? (с кем? с чем?) · Lokativ — o kome? o čemu? gde? (о ком? о чём? где?)',
          'Дельта с русским: система общая, отличаются окончания и два имени (Akuzativ = винительный, Lokativ = предложный). Вопросы учим по-сербски — они же подсказывают предлоги: o + Lokativ, s + Instrumental.',
        ],
        examples: [
          { sr: 'knjiga (N)', ru: 'книга (им.)' },
          { sr: 'knjige (G)', ru: 'книги (род.)' },
          { sr: 'knjizi (D/L)', ru: 'книге (дат./предл.)' },
          { sr: 'knjigu (A)', ru: 'книгу (вин.)' },
        ],
      },
      {
        heading: 'Предлоги и падежи',
        paragraphs: [
          'iz/od/bez + Genitiv: iz Rusije, od prijatelja, bez novca.',
          'u/na: «где» → Lokativ (u gradu), «куда» → Akuzativ (u grad).',
          's/sa + Instrumental: sa sestrom, s prijateljem.',
        ],
        examples: [
          { sr: 'iz Rusije', ru: 'из России' },
          { sr: 'u Beogradu', ru: 'в Белграде' },
          { sr: 'idem u grad', ru: 'иду в город' },
          { sr: 'sa sestrom', ru: 'с сестрой' },
        ],
      },
      {
        heading: 'Отрицание и акузатив/генитив',
        paragraphs: [
          'Утверждение: imam knjigu (акузатив). Отрицание: nemam knjige (генитив) — как русское «нет книги».',
          'Акузатив женских -a существительных: -u (sestru, kuću, vodu).',
        ],
        examples: [
          { sr: 'Imam sestru.', ru: 'У меня есть сестра.' },
          { sr: 'Nemam sestre.', ru: 'У меня нет сестры.' },
          { sr: 'Vidim kuću.', ru: 'Я вижу дом.' },
          { sr: 'Nemam vremena.', ru: 'Нет времени.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's2u1l11',
        titleRu: 'Nominativ: исходная форма',
        titleSr: 'Nominativ',
        insight:
          'Nominativ — именительный, форма из словаря: knjiga, grad, selo. Это база, от которой строятся остальные падежи — как в русском.',
        exercises: [
          { type: 'choice', prompt: 'Какой падеж «knjiga»?', promptLang: 'ru', options: ['Nominativ', 'Genitiv', 'Akuzativ'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'knjiga', ru: 'книга (N)' },
            { sr: 'grad', ru: 'город (N)' },
            { sr: 'selo', ru: 'село (N)' },
            { sr: 'voda', ru: 'вода (N)' },
          ] },
          { type: 'build', ru: 'Книга хорошая.', sr: 'Knjiga je dobra.', extra: ['knjigu', 'dobar'] },
          { type: 'choice', prompt: 'Voda je hladna', promptLang: 'sr', options: ['Вода холодная', 'Воды холодной', 'Воду холодную', 'Водой холодной'], answer: 0 },
          { type: 'blank', ru: 'Город большой.', before: '', after: ' je veliki.', answer: 'Grad', options: ['Grad', 'Gradu', 'Grada'] },
          { type: 'morpheme-build', ru: 'Книга', morphemes: ['knji', 'ga'], extra: ['ge', 'gu'], word: 'knjiga' },
        ],
      },
      {
        id: 's2u1l12',
        titleRu: 'Genitiv: iz, od, bez',
        titleSr: 'Genitiv: iz, od, bez',
        insight:
          'Genitiv = родительный. Предлоги iz (из), od (от), bez (без) всегда требуют его: iz Rusije, od prijatelja, bez novca. Женские -a → -e: iz Srbije.',
        exercises: [
          { type: 'blank', ru: 'Я из Сербии.', before: 'Ja sam iz ', after: '.', answer: 'Srbije', options: ['Srbija', 'Srbije', 'Srbiju'] },
          { type: 'choice', prompt: 'Без денег', promptLang: 'ru', options: ['bez novca', 'bez novac', 'bez novcu', 'bez novcem'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'iz Rusije', ru: 'из России' },
            { sr: 'od prijatelja', ru: 'от друга' },
            { sr: 'bez vode', ru: 'без воды' },
            { sr: 'iz Beograda', ru: 'из Белграда' },
          ] },
          { type: 'build', ru: 'Я из Москвы.', sr: 'Ja sam iz Moskve.', extra: ['Moskva', 'Srbije'] },
          { type: 'minimal-pair', ru: 'Из Сербии', options: ['iz Srbije', 'iz Srbiju'], answer: 0 },
          { type: 'choice', prompt: 'Od koga si?', promptLang: 'sr', options: ['От кого ты?', 'Кто ты?', 'Откуда ты?', 'К кому ты?'], answer: 0 },
        ],
      },
      {
        id: 's2u1l13',
        titleRu: 'Отрицание + генитив: nemam knjige',
        titleSr: 'Negacija + genitiv',
        insight:
          'Утверждение требует акузатива (imam knjigu), а отрицание — генитива: nemam knjige = «нет книги». Точно как в русском: «есть книгу → нет книги».',
        exercises: [
          { type: 'transform', sr: 'Imam knjigu.', ru: 'У меня есть книга.', instruction: 'Сделайте отрицание', options: ['Nemam knjige.', 'Nemam knjigu.', 'Ne imam knjige.'], answer: 0 },
          { type: 'blank', ru: 'У меня нет сестры.', before: 'Nemam ', after: '.', answer: 'sestre', options: ['sestru', 'sestre', 'sestra'] },
          { type: 'choice', prompt: 'Nemam vremena', promptLang: 'sr', options: ['У меня нет времени', 'У меня есть время', 'У меня нет воды', 'Я не спешу'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'imam knjigu', ru: 'есть книга (A)' },
            { sr: 'nemam knjige', ru: 'нет книги (G)' },
            { sr: 'imam sestru', ru: 'есть сестра (A)' },
            { sr: 'nemam sestre', ru: 'нет сестры (G)' },
          ] },
          { type: 'build', ru: 'У меня нет воды.', sr: 'Nemam vode.', extra: ['vodu', 'imam'] },
          { type: 'minimal-pair', ru: 'Нет времени', options: ['Nemam vremena', 'Nemam vreme'], answer: 0 },
        ],
      },
      {
        id: 's2u1l14',
        titleRu: 'Dativ: кому?',
        titleSr: 'Dativ',
        insight:
          'Dativ = дательный «кому?». Форма у -a существительных: -i (sestri, majci), у мужских: -u (prijatelju). «Pomažem sestri» — помогаю сестре.',
        exercises: [
          { type: 'blank', ru: 'Я помогаю сестре.', before: 'Pomažem ', after: '.', answer: 'sestri', options: ['sestru', 'sestre', 'sestri'] },
          { type: 'choice', prompt: 'Pomažem prijatelju', promptLang: 'sr', options: ['Я помогаю другу', 'Я вижу друга', 'Я с другом', 'Я от друга'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sestri', ru: 'сестре (D)' },
            { sr: 'prijatelju', ru: 'другу (D)' },
            { sr: 'majci', ru: 'маме (D)' },
            { sr: 'bratu', ru: 'брату (D)' },
          ] },
          { type: 'build', ru: 'Я пишу маме.', sr: 'Pišem majci.', extra: ['majku', 'sestri'] },
          { type: 'minimal-pair', ru: 'Помогаю брату', options: ['Pomažem bratu', 'Pomažem brata'], answer: 0 },
          { type: 'choice', prompt: 'Кому пишешь?', promptLang: 'ru', options: ['Kome pišeš?', 'Koga pišeš?', 'Gde pišeš?', 'Kad pišeš?'], answer: 0 },
        ],
      },
      {
        id: 's2u1l15',
        titleRu: 'Akuzativ: sestru, kuću',
        titleSr: 'Akuzativ',
        insight:
          'Akuzativ = винительный. У -a существительных окончание -u: vidim kuću, imam sestru, pijem vodu. Как русское «вижу сестру».',
        exercises: [
          { type: 'blank', ru: 'Я вижу дом.', before: 'Vidim ', after: '.', answer: 'kuću', options: ['kuća', 'kuće', 'kuću'] },
          { type: 'choice', prompt: 'Pijem vodu', promptLang: 'sr', options: ['Я пью воду', 'Я пью воды', 'Я пью воде', 'Я пью водой'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'vidim kuću', ru: 'вижу дом (A)' },
            { sr: 'imam sestru', ru: 'есть сестра (A)' },
            { sr: 'pijem vodu', ru: 'пью воду (A)' },
            { sr: 'čitam knjigu', ru: 'читаю книгу (A)' },
          ] },
          { type: 'build', ru: 'Я читаю книгу.', sr: 'Čitam knjigu.', extra: ['knjiga', 'kuću'] },
          { type: 'minimal-pair', ru: 'Вижу сестру', options: ['Vidim sestru', 'Vidim sestre'], answer: 0 },
          { type: 'morpheme-build', ru: 'Дом (A)', morphemes: ['kuć', 'u'], extra: ['a', 'e'], word: 'kuću' },
        ],
      },
      {
        id: 's2u1l16',
        titleRu: 'Akuzativ с предлогами: za, preko',
        titleSr: 'Akuzativ s predlozima',
        insight:
          'Предлоги za (для), preko (через), uz (вдоль) требуют акузатива: poklon za brata — подарок для брата, preko reke — через реку.',
        exercises: [
          { type: 'blank', ru: 'Подарок для сестры.', before: 'Poklon za ', after: '.', answer: 'sestru', options: ['sestra', 'sestre', 'sestru'] },
          { type: 'choice', prompt: 'preko reke', promptLang: 'sr', options: ['через реку', 'у реки', 'из реки', 'к реке'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'za brata', ru: 'для брата' },
            { sr: 'za sestru', ru: 'для сестры' },
            { sr: 'preko reke', ru: 'через реку' },
            { sr: 'za tebe', ru: 'для тебя' },
          ] },
          { type: 'build', ru: 'Это для тебя.', sr: 'Ovo je za tebe.', extra: ['mene', 'brata'] },
          { type: 'choice', prompt: 'Подарок для мамы', promptLang: 'ru', options: ['Poklon za majku', 'Poklon za majke', 'Poklon za majci', 'Poklon za majka'], answer: 0 },
        ],
      },
      {
        id: 's2u1l17',
        titleRu: 'Vokativ: обращение',
        titleSr: 'Vokativ',
        insight:
          'Vokativ — падеж обращения, которого в русском нет: «Zdravo, Marko!» (Здравствуй, Марко!), «Ana, dođi!» (Ана, иди!). У женских -a: -o → «Sestro!».',
        exercises: [
          { type: 'choice', prompt: 'Здравствуй, Марко!', promptLang: 'ru', options: ['Zdravo, Marko!', 'Zdravo, Marka!', 'Zdravo, Marku!', 'Zdravo, Markom!'], answer: 0 },
          { type: 'blank', ru: 'Сестра, иди сюда!', before: '', after: ', dođi ovde!', answer: 'Sestro', options: ['Sestro', 'Sestra', 'Sestru'] },
          { type: 'match', pairs: [
            { sr: 'Marko!', ru: 'Марко! (обращение)' },
            { sr: 'Sestro!', ru: 'Сестра!' },
            { sr: 'Ana!', ru: 'Ана!' },
            { sr: 'druže!', ru: 'дружище!' },
          ] },
          { type: 'build', ru: 'Здравствуй, Ана!', sr: 'Zdravo, Ana!', extra: ['Anu', 'Ane'] },
          { type: 'choice', prompt: 'Vokativ — это…', promptLang: 'ru', options: ['падеж обращения', 'падеж места', 'падеж отрицания'], answer: 0 },
        ],
      },
      {
        id: 's2u1l18',
        titleRu: 'Lokativ: u Beogradu, na poslu',
        titleSr: 'Lokativ',
        insight:
          'Lokativ = предложный: «где?». У -a существительных: -i (u školi), у мужских: -u (u Beogradu, na poslu). Всегда с предлогом: u, na, o.',
        exercises: [
          { type: 'blank', ru: 'Я в Белграде.', before: 'Ja sam u ', after: '.', answer: 'Beogradu', options: ['Beograd', 'Beogradu', 'Beograda'] },
          { type: 'choice', prompt: 'u školi', promptLang: 'sr', options: ['в школе', 'в школу', 'из школы', 'к школе'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'u Beogradu', ru: 'в Белграде' },
            { sr: 'u školi', ru: 'в школе' },
            { sr: 'na poslu', ru: 'на работе' },
            { sr: 'u Moskvi', ru: 'в Москве' },
          ] },
          { type: 'build', ru: 'Я в Москве.', sr: 'Ja sam u Moskvi.', extra: ['Moskva', 'Beogradu'] },
          { type: 'minimal-pair', ru: 'В городе', options: ['u gradu', 'u grad'], answer: 0 },
          { type: 'transform', sr: 'Ja sam u školi.', ru: 'Я в школе.', instruction: 'Сделайте «я иду в школу»', options: ['Idem u školu.', 'Idem u školi.', 'Idem školi.'], answer: 0 },
        ],
      },
      {
        id: 's2u1l19',
        titleRu: 'Instrumental: sa sestrom',
        titleSr: 'Instrumental',
        insight:
          'Instrumental = творительный «с кем? чем?»: sa sestrom (с сестрой), s prijateljem (с другом), nožem (ножом). У -a существительных: -om. Как русское «с сестрой».',
        exercises: [
          { type: 'blank', ru: 'Я с сестрой.', before: 'Ja sam sa ', after: '.', answer: 'sestrom', options: ['sestra', 'sestru', 'sestrom'] },
          { type: 'choice', prompt: 's prijateljem', promptLang: 'sr', options: ['с другом', 'для друга', 'от друга', 'без друга'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sa sestrom', ru: 'с сестрой' },
            { sr: 's prijateljem', ru: 'с другом' },
            { sr: 'sa majkom', ru: 'с мамой' },
            { sr: 's bratom', ru: 'с братом' },
          ] },
          { type: 'build', ru: 'Я иду с мамой.', sr: 'Idem sa majkom.', extra: ['majku', 'majci'] },
          { type: 'minimal-pair', ru: 'С сестрой', options: ['sa sestrom', 'sa sestru'], answer: 0 },
          { type: 'choice', prompt: 'Пишу ручкой', promptLang: 'ru', options: ['Pišem olovkom', 'Pišem olovku', 'Pišem olovke', 'Pišem olovka'], answer: 0 },
        ],
      },
      {
        id: 's2u1l20',
        titleRu: 'Семь падежей: обзор',
        titleSr: 'Sedam padeža',
        insight:
          'Система из 7 падежей общая с русской: N, G, D, A, V, I, L. Запомни пару «Akuzativ = винительный, Lokativ = предложный» — остальные имена совпадают.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'Nominativ', ru: 'именительный' },
            { sr: 'Genitiv', ru: 'родительный' },
            { sr: 'Dativ', ru: 'дательный' },
            { sr: 'Akuzativ', ru: 'винительный' },
            { sr: 'Instrumental', ru: 'творительный' },
          ] },
          { type: 'choice', prompt: 'Какой падеж отвечает на «кому?»?', promptLang: 'ru', options: ['Dativ', 'Akuzativ', 'Lokativ'], answer: 0 },
          { type: 'choice', prompt: 'Какой падеж отвечает на «где?»?', promptLang: 'ru', options: ['Lokativ', 'Genitiv', 'Vokativ'], answer: 0 },
          { type: 'choice', prompt: 'Какой падеж у «sestrom»?', promptLang: 'ru', options: ['Instrumental', 'Dativ', 'Akuzativ'], answer: 0 },
          { type: 'choice', prompt: 'Какой падеж у «knjigu»?', promptLang: 'ru', options: ['Akuzativ', 'Genitiv', 'Nominativ'], answer: 0 },
          { type: 'blank', ru: 'Книге (дательный)', before: 'knji', after: '', answer: 'zi', options: ['zi', 'ze', 'zu'] },
        ],
      },
      {
        id: 's2u1l21',
        titleRu: 'Множественное число падежей',
        titleSr: 'Množina padeža',
        insight:
          'Множественное число: N/A женских -a → -e (knjige), G → -a (knjiga — «много книг»), D/I/L → -ama (knjigama). «Nemam knjiga» = «нет книг».',
        exercises: [
          { type: 'choice', prompt: 'Книги (именительный мн.ч.)', promptLang: 'ru', options: ['knjige', 'knjiga', 'knjigama'], answer: 0 },
          { type: 'blank', ru: 'У меня нет книг.', before: 'Nemam ', after: '.', answer: 'knjiga', options: ['knjige', 'knjiga', 'knjigama'] },
          { type: 'choice', prompt: 'sa sestrama', promptLang: 'sr', options: ['с сёстрами', 'с сестрой', 'сестёр', 'сёстры'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'knjige', ru: 'книги (N/A мн.)' },
            { sr: 'knjiga', ru: 'книг (G мн.)' },
            { sr: 'knjigama', ru: 'книгами (I мн.)' },
            { sr: 'sestrama', ru: 'сёстрами (I мн.)' },
          ] },
          { type: 'build', ru: 'У меня есть книги.', sr: 'Imam knjige.', extra: ['knjiga', 'knjigama'] },
          { type: 'minimal-pair', ru: 'Нет книг', options: ['Nemam knjiga', 'Nemam knjige'], answer: 0 },
        ],
      },
      {
        id: 's2u1l22',
        titleRu: 'u/na: Lokativ ili Akuzativ',
        titleSr: 'U/na: L ili A',
        insight:
          'Один предлог — два падежа: «где» → Lokativ (u školi), «куда» → Akuzativ (u školu). Выбирай падеж по вопросу глагола, а не по предлогу.',
        exercises: [
          { type: 'choice', prompt: 'Я иду в школу', promptLang: 'ru', options: ['Idem u školu', 'Idem u školi', 'Idem školi'], answer: 0 },
          { type: 'choice', prompt: 'Я в школе', promptLang: 'ru', options: ['Ja sam u školi', 'Ja sam u školu', 'Ja sam školi'], answer: 0 },
          { type: 'blank', ru: 'Иду на работу.', before: 'Idem na ', after: '.', answer: 'posao', options: ['posao', 'poslu', 'posla'] },
          { type: 'match', pairs: [
            { sr: 'u školi', ru: 'в школе (L)' },
            { sr: 'u školu', ru: 'в школу (A)' },
            { sr: 'na poslu', ru: 'на работе (L)' },
            { sr: 'na posao', ru: 'на работу (A)' },
          ] },
          { type: 'build', ru: 'Иду в город.', sr: 'Idem u grad.', extra: ['gradu', 'školu'] },
          { type: 'transform', sr: 'Idem u školu.', ru: 'Я иду в школу.', instruction: 'Сделайте «я в школе»', options: ['Ja sam u školi.', 'Ja sam u školu.', 'Ja sam školu.'], answer: 0 },
        ],
      },
      {
        id: 's2u1l23',
        titleRu: 'Притяжательные: moj, tvoj, njegov',
        titleSr: 'Prisvojne zamenice',
        insight:
          'Притяжательные местоимения согласуются по роду: moj grad, moja knjiga, moje selo. «Njegov/njena» — его/её, как в русском.',
        exercises: [
          { type: 'choice', prompt: 'Моя книга', promptLang: 'ru', options: ['moja knjiga', 'moj knjiga', 'moje knjiga'], answer: 0 },
          { type: 'blank', ru: 'Мой город', before: '', after: ' grad', answer: 'moj', options: ['moj', 'moja', 'moje'] },
          { type: 'blank', ru: 'Его книга', before: '', after: ' knjiga', answer: 'njegova', options: ['njegov', 'njegova', 'njena'] },
          { type: 'match', pairs: [
            { sr: 'moj grad', ru: 'мой город' },
            { sr: 'moja knjiga', ru: 'моя книга' },
            { sr: 'moje selo', ru: 'моё село' },
            { sr: 'njena sestra', ru: 'его сестра' },
          ] },
          { type: 'build', ru: 'Это моя книга.', sr: 'Ovo je moja knjiga.', extra: ['moj', 'tvoja'] },
          { type: 'minimal-pair', ru: 'Моё село', options: ['moje selo', 'moja selo'], answer: 0 },
        ],
      },
      {
        id: 's2u1l24',
        titleRu: 'Клитики: me, te, ga, je',
        titleSr: 'Enklitike',
        insight:
          'Краткие формы местоимений — клитики: me (меня), te (тебя), ga (его), je (её). Они встают на второе место в фразе: «Vidim ga» = «Я его вижу», «Volim je» = «Я её люблю».',
        exercises: [
          { type: 'choice', prompt: 'Я его вижу', promptLang: 'ru', options: ['Vidim ga', 'Vidim je', 'Vidim me', 'Ga vidim ja ga'], answer: 0 },
          { type: 'choice', prompt: 'Volim je', promptLang: 'sr', options: ['Я её люблю', 'Я его люблю', 'Я тебя люблю', 'Она любит'], answer: 0 },
          { type: 'blank', ru: 'Он меня видит.', before: 'On ', after: ' vidi.', answer: 'me', options: ['me', 'te', 'ga'] },
          { type: 'match', pairs: [
            { sr: 'me', ru: 'меня' },
            { sr: 'te', ru: 'тебя' },
            { sr: 'ga', ru: 'его' },
            { sr: 'je', ru: 'её' },
          ] },
          { type: 'build', ru: 'Я тебя вижу.', sr: 'Vidim te.', extra: ['ga', 'me'] },
          { type: 'minimal-pair', ru: 'Я её вижу', options: ['Vidim je', 'Vidim ga'], answer: 0 },
        ],
      },
      {
        id: 's2u1l25',
        titleRu: 'Падежи: смешанная практика',
        titleSr: 'Padeži: mešano',
        insight:
          'Падежная машина собрана: предлог + вопрос + окончание. Дальше — узнавание форм в живом тексте: вкладка «Чтение» ждёт.',
        exercises: [
          { type: 'blank', ru: 'Я из Сербии.', before: 'Ja sam iz ', after: '.', answer: 'Srbije', options: ['Srbija', 'Srbije', 'Srbiju'] },
          { type: 'blank', ru: 'Я вижу сестру.', before: 'Vidim ', after: '.', answer: 'sestru', options: ['sestra', 'sestre', 'sestru'] },
          { type: 'blank', ru: 'Я с братом.', before: 'Ja sam s ', after: '.', answer: 'bratom', options: ['brat', 'brata', 'bratom'] },
          { type: 'transform', sr: 'Imam knjigu.', ru: 'У меня есть книга.', instruction: 'Сделайте отрицание', options: ['Nemam knjige.', 'Nemam knjigu.', 'Ne imam knjige.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'u Beogradu', ru: 'в Белграде (L)' },
            { sr: 'za sestru', ru: 'для сестры (A)' },
            { sr: 'bez novca', ru: 'без денег (G)' },
            { sr: 'sa majkom', ru: 'с мамой (I)' },
          ] },
          { type: 'build', ru: 'Я помогаю маме.', sr: 'Pomažem majci.', extra: ['majku', 'majkom'] },
          { type: 'choice', prompt: 'Vidim ga', promptLang: 'sr', options: ['Я его вижу', 'Я её вижу', 'Он меня видит', 'Я тебя вижу'], answer: 0 },
        ],
      },
    ],
  },
];
