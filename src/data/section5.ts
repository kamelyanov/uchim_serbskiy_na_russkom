import type { Theme } from '../types';

// Section 5 — Модуль 6 (B1→B2): «Косвенная речь и сложный синтаксис».
// Ось: kosovna reč (da/što/li, kazao je da...), relativne rečenice (koji/čiji),
// vezničke rečenice (zato što, iako, dok, da bih), red reči i klitike,
// bezlične konstrukcije, partice, pismo i stil.
// Идентификаторы уроков сохранены (s5u1l1..l51).

export const section5Units: Theme[] = [
  {
    id: 's5u1',
    titleRu: 'Сложный синтаксис',
    titleSr: 'Složena sintaksa',
    icon: 'Quote',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Косвенная речь: da + prezent/perfekt',
        paragraphs: [
          'Передаём чужие слова через «da»: On kaže da dolazi. (Он говорит, что придёт.) В прошедшем: On je rekao da dolazi / da je došao.',
          'Вопрос в косвенной речи: da li (On me pita da li dolazim — он спрашивает, приду ли я). Команда: da + prezent (Rekao mi je da dođem — он сказал мне прийти).',
        ],
        examples: [
          { sr: 'On kaže da dolazi.', ru: 'Он говорит, что придёт.' },
          { sr: 'Ona je rekla da je umorna.', ru: 'Она сказала, что устала.' },
          { sr: 'Pitao me je da li radim sutra.', ru: 'Он спросил меня, работаю ли я завтра.' },
          { sr: 'Rekla mi je da pozovem majku.', ru: 'Она сказала мне позвонить маме.' },
        ],
      },
      {
        heading: 'Относительные: koji, čiji',
        paragraphs: [
          '«Koji» = «который», согласуется по роду и числу с определяемым словом: čovek koji radi (человек, который работает), žena koja čita (женщина, которая читает).',
          '«Čiji» = «чей»: knjiga čiji je autor poznat (книга, автор которой известен). С предлогом: kuća u kojoj živim (дом, в котором я живу).',
        ],
        examples: [
          { sr: 'Prijatelj koji živi u Beogradu.', ru: 'Друг, который живёт в Белграде.' },
          { sr: 'Film koji smo gledali.', ru: 'Фильм, который мы смотрели.' },
          { sr: 'Čovek čije je auto crven.', ru: 'Человек, чья машина красная.' },
        ],
      },
      {
        heading: 'Порядок слов и клитики',
        paragraphs: [
          'Клитики (me, te, ga, je, mi, ti, mu, se, li, bi) стоят на втором месте в предложении: On mi ga je dao. (Он дал его мне.)',
          'Порядок клитиков строгий: дательные (mi, ti, mu) → винительные (me, te, ga) → je. Сербский гибче русского по месту слов, но клитики «приклеены» ко второй позиции.',
        ],
        examples: [
          { sr: 'Dao sam mu knjigu.', ru: 'Я дал ему книгу.' },
          { sr: 'On mi ga je pokazao.', ru: 'Он показал мне его.' },
          { sr: 'Video sam je juče.', ru: 'Я видел её вчера.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's5u1l1',
        titleRu: 'Косвенная речь: kaže da',
        titleSr: 'Kaže da...',
        insight:
          'Сербская косвенная речь проще русской: не нужно менять лицо («Он говорит, что придёт» — On kaže da dolazi). Глагол остаётся в том времени, в котором звучала мысль.',
        exercises: [
          { type: 'choice', prompt: 'Он говорит, что придёт', promptLang: 'ru', options: ['On kaže da dolazi', 'On kaže dolazi', 'On dolazi kaže', 'Kaže da on dolazi'], answer: 0 },
          { type: 'blank', ru: 'Она говорит, что работает.', before: 'Ona kaže ', after: ' radi.', answer: 'da', options: ['da', 'što', 'li'] },
          { type: 'choice', prompt: 'Mislim da je umoran', promptLang: 'sr', options: ['Я думаю, что он устал', 'Я думаю, он устал вчера', 'Мне кажется, он работает', 'Я знаю, что он устал'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kaže da', ru: 'говорит, что' },
            { sr: 'mislim da', ru: 'думаю, что' },
            { sr: 'znam da', ru: 'знаю, что' },
            { sr: 'verujem da', ru: 'верю, что' },
          ] },
          { type: 'build', ru: 'Я знаю, что он работает.', sr: 'Znam da on radi.', extra: ['što', 'je'] },
          { type: 'transform', sr: 'On dolazi.', ru: 'Он придёт.', instruction: 'Скажите: «Я думаю, что он придёт»', options: ['Mislim da on dolazi.', 'Mislim on dolazi.', 'On mislim da dolazi.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l2',
        titleRu: 'Прошедшее: rekao je da',
        titleSr: 'Rekao je da...',
        insight:
          'В прошедшем косвенная речь сохраняет время: «Rekao je da dolazi» (сказал, что придёт) или «da je došao» (что пришёл). В отличие от английского, согласования времён нет — как в русском.',
        exercises: [
          { type: 'choice', prompt: 'Он сказал, что пришёл', promptLang: 'ru', options: ['Rekao je da je došao', 'Rekao je da dođe', 'On kaže da je došao', 'Rekao sam da dolazi'], answer: 0 },
          { type: 'blank', ru: 'Она сказала, что устала.', before: 'Rekla je da ', after: ' umorna.', answer: 'je', options: ['je', 'sam', 'si'] },
          { type: 'choice', prompt: 'Rekao mi je da radi', promptLang: 'sr', options: ['Он сказал мне, что работает', 'Он сказал, что я работаю', 'Он говорит, что работал', 'Я сказал ему, что работаю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'rekao je da dolazi', ru: 'он сказал, что придёт' },
            { sr: 'rekla je da je došla', ru: 'она сказала, что пришла' },
            { sr: 'rekli su da rade', ru: 'они сказали, что работают' },
            { sr: 'rekao sam da znam', ru: 'я сказал, что знаю' },
          ] },
          { type: 'build', ru: 'Они сказали, что придут.', sr: 'Rekli su da dolaze.', extra: ['je', 'su'] },
          { type: 'transform', sr: 'Ona je umorna.', ru: 'Она устала.', instruction: 'Скажите: «Он сказал, что она устала»', options: ['Rekao je da je umorna.', 'Rekao je da ona umorna.', 'Rekao da je ona umorna je.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l3',
        titleRu: 'Косвенный вопрос: da li',
        titleSr: 'Da li...?',
        insight:
          'Косвенный вопрос «да/нет» — через «da li»: Pita me da li dolazim. (Он спрашивает меня, приду ли я.) Тот же «da li», что и в прямом вопросе, — один инструмент на два случая.',
        exercises: [
          { type: 'choice', prompt: 'Он спрашивает, приду ли я', promptLang: 'ru', options: ['Pita me da li dolazim', 'Pita me dolazim li', 'Pita da dolazim', 'On me pita da dolazim'], answer: 0 },
          { type: 'blank', ru: 'Она спросила, работаю ли я.', before: 'Pitala me je da li ', after: '.', answer: 'radim', options: ['radim', 'radiš', 'radi'] },
          { type: 'choice', prompt: 'Znam da li dolazi', promptLang: 'sr', options: ['Я знаю, придёт ли он', 'Я знаю, что он придёт', 'Я знаю, когда он придёт', 'Я не знаю, придёт ли он'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pita me da li dolazim', ru: 'спрашивает меня, приду ли я' },
            { sr: 'pitao je da li radim', ru: 'он спросил, работаю ли я' },
            { sr: 'ne znam da li dolazi', ru: 'не знаю, придёт ли он' },
            { sr: 'vidim da li je tu', ru: 'вижу, здесь ли он' },
          ] },
          { type: 'build', ru: 'Не знаю, придёт ли она.', sr: 'Ne znam da li dolazi.', extra: ['da', 'što'] },
          { type: 'transform', sr: 'Da li radi sutra?', ru: 'Работает ли он завтра?', instruction: 'Сделайте косвенный вопрос: «Он спрашивает...»', options: ['On pita da li radi sutra.', 'On pita radi li sutra da.', 'On pita da radi sutra.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l4',
        titleRu: 'Косвенный вопрос: šta, ko, kako',
        titleSr: 'Šta, ko, kako',
        insight:
          'Вопросительные слова в косвенной речи — те же: šta (что), ko (кто), kako (как), gde (где), kada (когда), zašto (почему). Ne znam gde je. (Не знаю, где он.) Никаких «if/whether»-замен.',
        exercises: [
          { type: 'choice', prompt: 'Не знаю, где он', promptLang: 'ru', options: ['Ne znam gde je', 'Ne znam da je gde', 'Ne znam što je', 'Ne znam je gde'], answer: 0 },
          { type: 'blank', ru: 'Скажи мне, когда придёшь.', before: 'Reci mi ', after: ' dolaziš.', answer: 'kada', options: ['kada', 'da li', 'što'] },
          { type: 'choice', prompt: 'Pitao sam ko dolazi', promptLang: 'sr', options: ['Я спросил, кто придёт', 'Я спросил, что придёт', 'Я сказал, кто придёт', 'Я знаю, кто придёт'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ne znam gde je', ru: 'не знаю, где он' },
            { sr: 'reci mi kada', ru: 'скажи мне, когда' },
            { sr: 'pitao sam ko', ru: 'я спросил, кто' },
            { sr: 'vidim kako radi', ru: 'вижу, как он работает' },
          ] },
          { type: 'build', ru: 'Я не понимаю, что он говорит.', sr: 'Ne razumem šta on govori.', extra: ['da li', 'ko'] },
          { type: 'transform', sr: 'Gde je on?', ru: 'Где он?', instruction: 'Сделайте косвенный вопрос: «Не знаю...»', options: ['Ne znam gde je on.', 'Ne znam da li je on gde.', 'Ne znam gde on je da.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l5',
        titleRu: 'Команда: rekao mi je da',
        titleSr: 'Rekao mi je da...',
        insight:
          'Косвенная команда — «da + prezent», а не инфинитив: Reko mi je da dođem. (Он сказал мне прийти.) Русский тоже так умеет («сказал, чтобы я пришёл»), но сербский требует это всегда.',
        exercises: [
          { type: 'choice', prompt: 'Он сказал мне прийти', promptLang: 'ru', options: ['Rekao mi je da dođem', 'Rekao mi je doći', 'Rekao sam da dođem', 'Rekao mi je da dolazim'], answer: 0 },
          { type: 'blank', ru: 'Она сказала мне позвонить.', before: 'Rekla mi je ', after: ' pozovem.', answer: 'da', options: ['da', 'da li', 'što'] },
          { type: 'choice', prompt: 'Rekli su nam da ne čekamo', promptLang: 'sr', options: ['Они сказали нам не ждать', 'Они сказали, что мы не ждём', 'Они не сказали нам ждать', 'Они сказали, что не ждут'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'rekao mi je da dođem', ru: 'он сказал мне прийти' },
            { sr: 'rekla mi je da pišem', ru: 'она сказала мне писать' },
            { sr: 'rekli su da sednemo', ru: 'они сказали сесть' },
            { sr: 'reče mi da ne idem', ru: 'он сказал мне не идти' },
          ] },
          { type: 'build', ru: 'Мама сказала мне поесть.', sr: 'Mama mi je rekla da jedem.', extra: ['da li', 'je'] },
          { type: 'transform', sr: 'Dođi ovde!', ru: 'Приди сюда!', instruction: 'Передайте косвенно: «Он сказал мне...»', options: ['Rekao mi je da dođem ovde.', 'Rekao mi je doći ovde.', 'Rekao mi da dolazim ovde.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l6',
        titleRu: 'Косвенная речь: практика',
        titleSr: 'Vezana reč: vežba',
        insight:
          'Три инструмента косвенной речи: «da» (утверждение), «da li» (вопрос да/нет), вопросительное слово (šta, ko, gde). Команда — всегда «da + prezent».',
        exercises: [
          { type: 'choice', prompt: 'Он сказал, что не знает', promptLang: 'ru', options: ['Rekao je da ne zna', 'Rekao je ne zna', 'Rekao je da zna ne', 'Ne rekao je da zna'], answer: 0 },
          { type: 'blank', ru: 'Она спросила, что я делаю.', before: 'Pitala je ', after: ' radim.', answer: 'šta', options: ['šta', 'da li', 'da'] },
          { type: 'choice', prompt: 'Mislila je da sam bolestan', promptLang: 'sr', options: ['Она думала, что я болен', 'Она думала, что она больна', 'Она сказала, что я болен', 'Она знает, что я был болен'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'rekao je da ne zna', ru: 'он сказал, что не знает' },
            { sr: 'pitala je šta radim', ru: 'она спросила, что я делаю' },
            { sr: 'rekao mi je da dođem', ru: 'он сказал мне прийти' },
            { sr: 'ne znam da li je tu', ru: 'не знаю, здесь ли он' },
          ] },
          { type: 'build', ru: 'Он сказал, что видел меня.', sr: 'Rekao je da me je video.', extra: ['sam', 'ga'] },
          { type: 'transform', sr: 'Ne mogu da dođem.', ru: 'Я не могу прийти.', instruction: 'Передайте: «Она сказала, что не может прийти»', options: ['Rekla je da ne može da dođe.', 'Rekla je ne može da dođe.', 'Rekla je da ne mogu da dođem.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l7',
        titleRu: 'Относительные: koji',
        titleSr: 'Koji, koja, koje',
        insight:
          '«Koji» согласуется с определяемым словом, а не с подлежащим: čovek koji radi (м.р.), žena koja radi (ж.р.), dete koje radi (ср.р.). Как «который» в русском — та же логика.',
        exercises: [
          { type: 'choice', prompt: 'Человек, который работает', promptLang: 'ru', options: ['Čovek koji radi', 'Čovek koja radi', 'Čovek koje radi', 'Čovek da radi'], answer: 0 },
          { type: 'blank', ru: 'Женщина, которая читает.', before: 'Žena ', after: ' čita.', answer: 'koja', options: ['koji', 'koja', 'koje'] },
          { type: 'choice', prompt: 'Dete koje spava', promptLang: 'sr', options: ['Ребёнок, который спит', 'Дети, которые спят', 'Ребёнок, которого спят', 'Ребёнок спит'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čovek koji radi', ru: 'человек, который работает' },
            { sr: 'žena koja čita', ru: 'женщина, которая читает' },
            { sr: 'dete koje spava', ru: 'ребёнок, который спит' },
            { sr: 'ljudi koji dolaze', ru: 'люди, которые приходят' },
          ] },
          { type: 'build', ru: 'Дом, который стоит здесь.', sr: 'Kuća koja stoji ovde.', extra: ['koji', 'koje'] },
          { type: 'transform', sr: 'Prijatelj dolazi.', ru: 'Друг приходит.', instruction: 'Соедините: «друг, который приходит»', options: ['prijatelj koji dolazi', 'prijatelj koja dolazi', 'prijatelj da dolazi'], answer: 0 },
        ],
      },
      {
        id: 's5u1l8',
        titleRu: 'Koji по падежам',
        titleSr: 'Koji: padeži',
        insight:
          '«Koji» склоняется как прилагательное: knjigu koju čitam (в.п.), prijatelju kojem pišem (д.п.), kuća u kojoj živim (п.п.). Падеж показывает роль слова во второй части.',
        exercises: [
          { type: 'choice', prompt: 'Книга, которую я читаю', promptLang: 'ru', options: ['Knjiga koju čitam', 'Knjiga koja čitam', 'Knjiga koji čitam', 'Knjiga čitam koju'], answer: 0 },
          { type: 'blank', ru: 'Дом, в котором я живу.', before: 'Kuća u ', after: ' živim.', answer: 'kojoj', options: ['kojoj', 'koja', 'koji'] },
          { type: 'choice', prompt: 'Prijatelj kojem pišem', promptLang: 'sr', options: ['Друг, которому я пишу', 'Друг, который пишет мне', 'Друг, которого я пишу', 'Друг пишет'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'knjigu koju čitam', ru: 'книгу, которую я читаю' },
            { sr: 'kuća u kojoj živim', ru: 'дом, в котором я живу' },
            { sr: 'prijatelj kojem pišem', ru: 'друг, которому я пишу' },
            { sr: 'film koji gledam', ru: 'фильм, который я смотрю' },
          ] },
          { type: 'build', ru: 'Город, в котором я родился.', sr: 'Grad u kojem sam rođen.', extra: ['kojoj', 'koji'] },
          { type: 'transform', sr: 'Vidim knjigu. Ona je nova.', ru: 'Я вижу книгу. Она новая.', instruction: 'Соедините: «книгу, которая новая»', options: ['Vidim knjigu koja je nova.', 'Vidim knjigu koju je nova.', 'Vidim knjigu koja nova je.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l9',
        titleRu: 'Чей: čiji',
        titleSr: 'Čiji',
        insight:
          '«Čiji» = «чей», согласуется с тем, что принадлежит: kuća čiji je krov crven (дом, чья крыша красная — krov м.р. → čiji), čovek čije je auto crven (auto ср.р. → čije), pisac čije su knjige poznate (мн.ч. → čije). Смотрите на род и число принадлежащего слова.',
        exercises: [
          { type: 'choice', prompt: 'Человек, чья машина красная', promptLang: 'ru', options: ['Čovek čije je auto crven', 'Čovek čiji je auto crven', 'Čovek čija je auto crven', 'Čovek čije auto crven je'], answer: 0 },
          { type: 'blank', ru: 'Писатель, книги которого я читаю.', before: 'Pisac ', after: ' knjige čitam.', answer: 'čije', options: ['čiji', 'čija', 'čije'] },
          { type: 'choice', prompt: 'Žena čiji je muž lekar', promptLang: 'sr', options: ['Женщина, муж которой — врач', 'Женщина, чья жена — врач', 'Женщина, которую лечит муж', 'Женщина, у которой муж работает'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čiji je krov crven', ru: 'чья крыша красная (м.р. объект)' },
            { sr: 'čija je kuća', ru: 'чей дом (ж.р. объект)' },
            { sr: 'čije je dete', ru: 'чей ребёнок (ср.р. объект)' },
            { sr: 'čiji su roditelji', ru: 'чьи родители (мн.ч.)' },
          ] },
          { type: 'build', ru: 'Дом, чья крыша красная.', sr: 'Kuća čiji je krov crven.', extra: ['čija', 'čije'] },
          { type: 'transform', sr: 'To je knjiga. Njen autor je poznat.', ru: 'Это книга. Её автор известен.', instruction: 'Соедините: «книга, чей автор известен»', options: ['knjiga čiji je autor poznat', 'knjiga čija je autor poznat', 'knjiga čiji autor je poznat je'], answer: 0 },
        ],
      },
      {
        id: 's5u1l10',
        titleRu: 'Koji с предлогами',
        titleSr: 'Koji s predlozima',
        insight:
          'Предлог стоит прямо перед «koji»: s kojim (с которым), na koje (на которое), u kojoj (в которой). Для одушевлённых может выступать «ko»: prijatelj s kojim razgovaram / prijatelj s kim razgovaram. Падеж «koji» зависит от роли во второй части.',
        exercises: [
          { type: 'choice', prompt: 'Друг, с которым я разговариваю', promptLang: 'ru', options: ['Prijatelj s kojim razgovaram', 'Prijatelj kojim s razgovaram', 'Prijatelj koji s razgovaram', 'Prijatelj s koji razgovaram'], answer: 0 },
          { type: 'blank', ru: 'Письмо, на которое отвечаю.', before: 'Pismo na ', after: ' odgovaram.', answer: 'koje', options: ['koje', 'koji', 'koju'] },
          { type: 'choice', prompt: 'Kola za koja sam platio', promptLang: 'sr', options: ['Машина, за которую я заплатил', 'Машина, которую я купил за деньги', 'Машина, в которой я еду', 'Машина, которую я заплатил'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 's kojim razgovaram', ru: 'с которым разговариваю' },
            { sr: 'na koje odgovaram', ru: 'на которое отвечаю' },
            { sr: 'u kojoj živim', ru: 'в которой живу' },
            { sr: 'za koju radim', ru: 'на которую (компанию) работаю' },
          ] },
          { type: 'build', ru: 'Тема, о которой говорим.', sr: 'Tema o kojoj govorimo.', extra: ['koji', 'o kome'] },
          { type: 'transform', sr: 'Imam prijatelja. S njim putujem.', ru: 'У меня есть друг. С ним я путешествую.', instruction: 'Соедините: «друг, с которым путешествую»', options: ['prijatelj s kojim putujem', 'prijatelj koji s putujem', 'prijatelj s koga putujem'], answer: 0 },
        ],
      },
      {
        id: 's5u1l11',
        titleRu: 'Koji/čiji: практика',
        titleSr: 'Koji i čiji: vežba',
        insight:
          'Схема: определяемое слово + koji (в нужном падеже) + вторая часть. «Čiji» — только для принадлежности. Это главный инструмент длинных фраз на B2.',
        exercises: [
          { type: 'choice', prompt: 'Фильм, который мы вчера смотрели', promptLang: 'ru', options: ['Film koji smo juče gledali', 'Film koji gledali smo juče', 'Film koji smo gledali juče su', 'Film koji smo juče gledali su'], answer: 0 },
          { type: 'blank', ru: 'Девушка, которую я люблю.', before: 'Devojka ', after: ' volim.', answer: 'koju', options: ['koju', 'koja', 'koji'] },
          { type: 'choice', prompt: 'Auto čiji je motor pokvaren', promptLang: 'sr', options: ['Машина, у которой сломан мотор', 'Машина, которую сломал мотор', 'Машина, мотор которой чинят', 'Машина со сломанным мотором была'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'film koji smo gledali', ru: 'фильм, который мы смотрели' },
            { sr: 'devojka koju volim', ru: 'девушка, которую я люблю' },
            { sr: 'kuća u kojoj živimo', ru: 'дом, в котором мы живём' },
            { sr: 'čovek čije je auto novo', ru: 'человек, чья машина новая' },
          ] },
          { type: 'build', ru: 'Письмо, на которое жду ответа.', sr: 'Pismo na koje čekam odgovor.', extra: ['koji', 'od'] },
          { type: 'transform', sr: 'Kupio sam knjigu. Ona je bila skupa.', ru: 'Я купил книгу. Она была дорогой.', instruction: 'Соедините: «книгу, которая была дорогой»', options: ['Kupio sam knjigu koja je bila skupa.', 'Kupio sam knjigu koja bila skupa je.', 'Kupio sam knjigu koju je bila skupa.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l12',
        titleRu: 'Причина: zato što, jer',
        titleSr: 'Zato što, jer',
        insight:
          '«Zato što» = «потому что» (сильная связь с «zato» — «поэтому»), «jer» = «ибо, потому что» (легче, книжнее). Русская пара «поэтому — потому что» в сербском буквально видна: zato — zato što.',
        exercises: [
          { type: 'choice', prompt: 'Я устал, потому что работал', promptLang: 'ru', options: ['Umoran sam zato što sam radio', 'Umoran sam zato što sam radim', 'Umoran sam što zato radio', 'Zato umoran sam što radio'], answer: 0 },
          { type: 'blank', ru: 'Она не пришла, потому что болела.', before: 'Nije došla ', after: ' što je bila bolesna.', answer: 'zato', options: ['zato', 'jer', 'pa'] },
          { type: 'choice', prompt: 'Nisam gladan, jer sam jeo', promptLang: 'sr', options: ['Я не голоден, потому что ел', 'Я голоден, потому что не ел', 'Я не ел, потому что голоден', 'Я поел, поэтому голоден'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'zato što', ru: 'потому что' },
            { sr: 'jer', ru: 'ибо, так как' },
            { sr: 'zato', ru: 'поэтому' },
            { sr: 'pa zato', ru: 'и поэтому' },
          ] },
          { type: 'build', ru: 'Я дома, потому что идёт дождь.', sr: 'Kod kuće sam zato što pada kiša.', extra: ['jer', 'ne'] },
          { type: 'transform', sr: 'Radio sam. Umoran sam.', ru: 'Я работал. Я устал.', instruction: 'Соедините причиной', options: ['Umoran sam zato što sam radio.', 'Radio sam zato što sam umoran.', 'Umoran sam jer radio sam.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l13',
        titleRu: 'Цель: da bih',
        titleSr: 'Da bih, kako bih',
        insight:
          'Цель с субъектом: «da bih + причастие» или «kako bih»: Učim da bih položio ispit. (Учусь, чтобы сдать экзамен.) «Da» + prezent — только если субъект тот же и действие настоящее/будущее: Učim da položim ispit.',
        exercises: [
          { type: 'choice', prompt: 'Учусь, чтобы сдать экзамен', promptLang: 'ru', options: ['Učim da bih položio ispit', 'Učim da položim ispit', 'Učim da bih polagao ispit juče', 'Učim kako položim ispit'], answer: 0 },
          { type: 'blank', ru: 'Пришёл, чтобы поговорить.', before: 'Došao sam ', after: ' bih razgovarao.', answer: 'da', options: ['da', 'kako', 'da li'] },
          { type: 'choice', prompt: 'Radi da bi zarađivao', promptLang: 'sr', options: ['Он работает, чтобы зарабатывать', 'Он работал, чтобы заработать', 'Он работает, потому что зарабатывает', 'Он работал, чтобы зарабатывать'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'da bih položio', ru: 'чтобы сдать (я, муж.)' },
            { sr: 'da bi zarađivao', ru: 'чтобы зарабатывал (он)' },
            { sr: 'kako bismo uspeli', ru: 'чтобы мы успели' },
            { sr: 'da biste videli', ru: 'чтобы вы увидели' },
          ] },
          { type: 'build', ru: 'Экономлю, чтобы купить машину.', sr: 'Štedim da bih kupio auto.', extra: ['da li', 'sam'] },
          { type: 'transform', sr: 'Učim srpski. Hoću da razumem pesme.', ru: 'Я учу сербский. Хочу понимать песни.', instruction: 'Соедините целью', options: ['Učim srpski da bih razumeo pesme.', 'Učim srpski da razumem pesme hoću.', 'Učim srpski kako da pesme razumem.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l14',
        titleRu: 'Уступка: iako, uprkos',
        titleSr: 'Iako, uprkos',
        insight:
          '«Iako» = «хотя»: Iako pada kiša, idem. (Хотя идёт дождь, я иду.) «Uprkos» + датив = «несмотря на»: uprkos kiši. Оба слова — маркеры B2-речи, в русском прямые аналоги.',
        exercises: [
          { type: 'choice', prompt: 'Хотя идёт дождь, я иду', promptLang: 'ru', options: ['Iako pada kiša, idem', 'Iako kiša pada, idem li', 'Uprkos kiša, idem', 'Iako padne kiša, idem sam'], answer: 0 },
          { type: 'blank', ru: 'Несмотря на дождь, мы пошли.', before: 'Uprkos ', after: ', pošli smo.', answer: 'kiši', options: ['kiši', 'kiša', 'kiše'] },
          { type: 'choice', prompt: 'Iako je umoran, radi', promptLang: 'sr', options: ['Хотя он устал, работает', 'Он устал, поэтому работает', 'Он устал и не работает', 'Хотя он работал, устал'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'iako', ru: 'хотя' },
            { sr: 'uprkos + Dat', ru: 'несмотря на' },
            { sr: 'iako je kasno', ru: 'хотя поздно' },
            { sr: 'uprkos svemu', ru: 'несмотря ни на что' },
          ] },
          { type: 'build', ru: 'Хотя я устал, я работаю.', sr: 'Iako sam umoran, radim.', extra: ['zato', 'ne'] },
          { type: 'transform', sr: 'Pada kiša. Idemo.', ru: 'Идёт дождь. Мы идём.', instruction: 'Соедините уступкой', options: ['Iako pada kiša, idemo.', 'Zato što pada kiša, idemo.', 'Pada kiša, pa ne idemo.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l15',
        titleRu: 'Время: dok, čim, nakon što',
        titleSr: 'Dok, čim, nakon što',
        insight:
          '«Dok» = «пока/в то время как», «čim» = «как только», «nakon što» = «после того как». Точные аналоги русских союзов — переносите русскую логику напрямую.',
        exercises: [
          { type: 'choice', prompt: 'Позвони, как только приедешь', promptLang: 'ru', options: ['Pozovi čim stigneš', 'Pozovi dok stigneš', 'Pozovi nakon što stižeš juče', 'Pozovi čim stižeš juče'], answer: 0 },
          { type: 'blank', ru: 'Пока я читал, она готовила.', before: 'Dok sam ', after: ', ona je kuvala.', answer: 'čitao', options: ['čitao', 'čitam', 'čita'] },
          { type: 'choice', prompt: 'Nakon što je pojeo, otišao je', promptLang: 'sr', options: ['После того как он поел, он ушёл', 'Пока он ел, он ушёл', 'Как только он ест, он уходит', 'Он ушёл, прежде чем поел'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dok', ru: 'пока, в то время как' },
            { sr: 'čim', ru: 'как только' },
            { sr: 'nakon što', ru: 'после того как' },
            { sr: 'pre nego što', ru: 'прежде чем' },
          ] },
          { type: 'build', ru: 'Подожди, пока я закончу.', sr: 'Sačekaj dok završim.', extra: ['čim', 'da'] },
          { type: 'transform', sr: 'Došao je. Odmah je pozvao majku.', ru: 'Он пришёл. Сразу позвонил маме.', instruction: 'Соедините: «как только пришёл»', options: ['Čim je došao, pozvao je majku.', 'Dok je došao, pozvao je majku.', 'Nakon što dolazi, pozvao je majku.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l16',
        titleRu: 'Условие: ukoliko',
        titleSr: 'Ukoliko, pod uslovom',
        insight:
          '«Ukoliko» = «если» (официальнее, чем «ako»): Ukoliko bude kiše, ostajemo. «Pod uslovom da» = «при условии, что». На B2 «ako» уже маловато для деловой речи.',
        exercises: [
          { type: 'choice', prompt: 'Если будет дождь, останемся', promptLang: 'ru', options: ['Ukoliko bude kiše, ostajemo', 'Ukoliko je kiša, ostali smo', 'Ako bude kiše ostajemo li', 'Ukoliko kiša, ostajemo'], answer: 0 },
          { type: 'blank', ru: 'При условии, что ты придёшь.', before: 'Pod uslovom ', after: ' dođeš.', answer: 'da', options: ['da', 'što', 'li'] },
          { type: 'choice', prompt: 'Ukoliko ne stigneš, javi', promptLang: 'sr', options: ['Если не успеешь, сообщи', 'Когда ты приедешь, сообщи', 'Если ты не приехал, сообщил', 'Сообщи, потому что не успел'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ukoliko', ru: 'если (офиц.)' },
            { sr: 'pod uslovom da', ru: 'при условии, что' },
            { sr: 'u slučaju da', ru: 'в случае если' },
            { sr: 'bez obzira da li', ru: 'независимо от того, ... ли' },
          ] },
          { type: 'build', ru: 'Если будет время, позвоню.', sr: 'Ukoliko budem imao vremena, zvaću.', extra: ['da li', 'sam'] },
          { type: 'transform', sr: 'Ako pada kiša, ostajemo.', ru: 'Если идёт дождь, остаёмся.', instruction: 'Сделайте официально (ukoliko)', options: ['Ukoliko pada kiša, ostajemo.', 'Ukoliko kiša pada, ostajemo li.', 'Pod uslovom pada kiša, ostajemo.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l17',
        titleRu: 'Сравнение: kao da',
        titleSr: 'Kao da',
        insight:
          '«Kao da» = «как будто»: Govori kao da zna sve. (Говорит, как будто знает всё.) После «kao da» — обычное время. Русское «будто бы» тут не нужно — хватает «kao da».',
        exercises: [
          { type: 'choice', prompt: 'Говорит, как будто знает всё', promptLang: 'ru', options: ['Govori kao da zna sve', 'Govori kao zna sve', 'Govori da kao zna sve', 'Kao govori da sve zna'], answer: 0 },
          { type: 'blank', ru: 'Выглядит, как будто устал.', before: 'Izgleda kao da ', after: ' umoran.', answer: 'je', options: ['je', 'sam', 'si'] },
          { type: 'choice', prompt: 'Radi kao da je mašina', promptLang: 'sr', options: ['Работает, как будто он машина', 'Он работает как машина всегда', 'Он машина, которая работает', 'Работает, потому что машина'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kao da', ru: 'как будто' },
            { sr: 'kao da spava', ru: 'как будто спит' },
            { sr: 'kao da ništa ne zna', ru: 'как будто ничего не знает' },
            { sr: 'kao da je juče bilo', ru: 'как будто это было вчера' },
          ] },
          { type: 'build', ru: 'Выглядит, как будто видел призрака.', sr: 'Izgleda kao da je video duha.', extra: ['kao', 'li'] },
          { type: 'transform', sr: 'On zna sve.', ru: 'Он знает всё.', instruction: 'Скажите: «Говорит, как будто знает всё»', options: ['Govori kao da zna sve.', 'Govori kao zna sve da.', 'Kao da govori sve zna.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l18',
        titleRu: 'Связки: практика',
        titleSr: 'Veznici: vežba',
        insight:
          'Итог блока: zato što (причина), da bih (цель), iako (уступка), dok/čim (время), ukoliko (условие), kao da (сравнение). Шесть союзов закрывают 90% сложных предложений.',
        exercises: [
          { type: 'choice', prompt: 'Хотя было поздно, он продолжал', promptLang: 'ru', options: ['Iako je bilo kasno, nastavio je', 'Zato što je kasno, nastavio je', 'Iako bilo kasno, on nastavio', 'Uprkos kasno, nastavio je'], answer: 0 },
          { type: 'blank', ru: 'Он учит сербский, чтобы работать в Белграде.', before: 'Uči srpski ', after: ' bih radio u Beogradu.', answer: 'da', options: ['da', 'kako', 'što'] },
          { type: 'choice', prompt: 'Čim je stigao, zvao je', promptLang: 'sr', options: ['Как только приехал, позвонил', 'Пока ехал, звонил', 'Позвонил, прежде чем приехать', 'Приехал и не позвонил'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'iako je bilo kasno', ru: 'хотя было поздно' },
            { sr: 'da bih radio', ru: 'чтобы работать (я)' },
            { sr: 'čim je stigao', ru: 'как только приехал' },
            { sr: 'ukoliko bude vremena', ru: 'если будет время' },
          ] },
          { type: 'build', ru: 'Позвони, как только сможешь.', sr: 'Pozovi čim možeš.', extra: ['dok', 'da'] },
          { type: 'transform', sr: 'Umoran je. Radi.', ru: 'Он устал. Работает.', instruction: 'Соедините уступкой', options: ['Iako je umoran, radi.', 'Zato što je umoran, radi.', 'Kao da je umoran, radi.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l19',
        titleRu: 'Клитики на втором месте',
        titleSr: 'Klitike: drugo mesto',
        insight:
          'Золотое правило сербского: клитики (je, se, li, bi, mi, ga...) стоят строго на втором месте. «Juče sam video» и «Video sam juče» — оба верны, но «Sam juče video» — ошибка: «sam» не может начинать фразу.',
        exercises: [
          { type: 'choice', prompt: 'Вчера я видел его', promptLang: 'ru', options: ['Juče sam ga video', 'Sam juče ga video', 'Juče ga sam video', 'Video sam juče ga'], answer: 0 },
          { type: 'blank', ru: 'Я вчера работал.', before: 'Juče ', after: ' radio.', answer: 'sam', options: ['sam', 'radio', 'ja'] },
          { type: 'choice', prompt: 'On se nije vratio', promptLang: 'sr', options: ['Он не вернулся', 'Он вернулся не сам', 'Он не сам вернулся', 'Он вернулся'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'juče sam video', ru: 'вчера я видел' },
            { sr: 'video sam juče', ru: 'я видел вчера' },
            { sr: 'on se nije vratio', ru: 'он не вернулся' },
            { sr: 'zašto si kasnio?', ru: 'почему ты опоздал?' },
          ] },
          { type: 'build', ru: 'Сегодня я работаю дома.', sr: 'Danas radim kod kuće.', extra: ['sam', 'li'] },
          { type: 'transform', sr: 'Video sam ga juče.', ru: 'Я видел его вчера.', instruction: 'Начните с «juče»', options: ['Juče sam ga video.', 'Juče ga video sam.', 'Sam juče video ga.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l20',
        titleRu: 'Клитики: me, te, ga, je',
        titleSr: 'Klitike: me, te, ga, je',
        insight:
          'Короткие местоимения-клитики: me (меня), te (тебя), ga (его), je (её/его ср.р.), nas, vas, ih. Они заменяют полные oblike: Vidim njega → Vidim ga. На B2 без них никак.',
        exercises: [
          { type: 'choice', prompt: 'Я вижу его', promptLang: 'ru', options: ['Vidim ga', 'Vidim njega', 'Ga vidim', 'Vidim je'], answer: 0 },
          { type: 'blank', ru: 'Она видит меня.', before: 'Ona ', after: ' vidi.', answer: 'me', options: ['me', 'te', 'ga'] },
          { type: 'choice', prompt: 'Poznajem ih', promptLang: 'sr', options: ['Я знаю их', 'Я знаю его', 'Они знают меня', 'Я знаю её'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'me', ru: 'меня' },
            { sr: 'te', ru: 'тебя' },
            { sr: 'ga', ru: 'его' },
            { sr: 'ih', ru: 'их' },
          ] },
          { type: 'build', ru: 'Я не понимаю тебя.', sr: 'Ne razumem te.', extra: ['me', 'se'] },
          { type: 'transform', sr: 'Vidim knjigu.', ru: 'Я вижу книгу.', instruction: 'Замените местоимением (книга = ж.р.)', options: ['Vidim je.', 'Vidim ga.', 'Vidim ih.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l21',
        titleRu: 'Двойные клитики: on mi ga je dao',
        titleSr: 'Dve klitike',
        insight:
          'Несколько клитиков идут цепочкой в строгом порядке: дательный → винительный → je: On mi ga je dao. (Он дал его мне.) «Je» всегда последний. Как в русском «он мне его дал» — только компактнее.',
        exercises: [
          { type: 'choice', prompt: 'Он дал его мне', promptLang: 'ru', options: ['On mi ga je dao', 'On ga mi je dao', 'On mi je ga dao', 'Mi ga je on dao'], answer: 0 },
          { type: 'blank', ru: 'Я показал её тебе.', before: 'Pokazao sam ti ', after: '.', answer: 'je', options: ['je', 'ga', 'ih'] },
          { type: 'choice', prompt: 'Dao sam mu ih', promptLang: 'sr', options: ['Я дал их ему', 'Я дал ему её', 'Он дал мне их', 'Я дал ей их'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mi ga je dao', ru: 'дал его мне' },
            { sr: 'ti je pokazao', ru: 'показал её тебе' },
            { sr: 'mu ih je dao', ru: 'дал их ему' },
            { sr: 'nam je rekao', ru: 'сказал нам' },
          ] },
          { type: 'build', ru: 'Он отправил его мне.', sr: 'Poslao mi ga je.', extra: ['sam', 'ti'] },
          { type: 'transform', sr: 'On daje knjigu meni.', ru: 'Он даёт книгу мне.', instruction: 'Замените клитиками (книга → je)', options: ['On mi je daje.', 'On je mi daje.', 'Mi je on daje.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l22',
        titleRu: 'Порядок слов и акцент',
        titleSr: 'Red reči i naglasak',
        insight:
          'Сербский выносит в начало то, о чём фраза: «Knjigu sam pročitao» (книгу — объект в фокусе) vs «Pročitao sam knjigu» (нейтрально). Порядок свободнее русского, но клитики держат вторую позицию.',
        exercises: [
          { type: 'choice', prompt: 'Книгу я прочитал (акцент на «книгу»)', promptLang: 'ru', options: ['Knjigu sam pročitao', 'Pročitao sam knjigu', 'Sam knjigu pročitao', 'Pročitao knjigu sam'], answer: 0 },
          { type: 'blank', ru: 'Его я видел вчера.', before: 'Njega ', after: ' video juče.', answer: 'sam', options: ['sam', 'ga', 'je'] },
          { type: 'choice', prompt: 'Srbiju volim', promptLang: 'sr', options: ['Сербию я люблю (акцент)', 'Я люблю Сербию (нейтрально)', 'Сербия любит меня', 'Я в Сербии люблю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'knjigu sam pročitao', ru: 'книгу я прочитал' },
            { sr: 'juče sam radio', ru: 'вчера я работал' },
            { sr: 'Beograd poznajem dobro', ru: 'Белград я хорошо знаю' },
            { sr: 'njega ne poznajem', ru: 'его я не знаю' },
          ] },
          { type: 'build', ru: 'Сербский я учу год.', sr: 'Srpski učim godinu dana.', extra: ['sam', 'ga'] },
          { type: 'transform', sr: 'Volim Srbiju.', ru: 'Я люблю Сербию.', instruction: 'Вынесите «Srbiju» в начало (акцент)', options: ['Srbiju volim.', 'Srbiju ja volim sam.', 'Volim Srbiju ja.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l23',
        titleRu: 'Порядок слов: практика',
        titleSr: 'Red reči: vežba',
        insight:
          'Проверка: клитика — на втором месте, фокус — в начале, «je» — последний в цепочке. Соблюдайте эти три правила, и порядок слов всегда будет верным.',
        exercises: [
          { type: 'choice', prompt: 'Ему я дал книгу', promptLang: 'ru', options: ['Njemu sam dao knjigu', 'Sam njemu dao knjigu', 'Njemu dao sam knjigu', 'Dao njemu knjigu sam'], answer: 0 },
          { type: 'blank', ru: 'Его мне дал вчера.', before: 'Njega mi ', after: ' dao juče.', answer: 'je', options: ['je', 'ga', 'sam'] },
          { type: 'choice', prompt: 'Zašto mi ga nisi pokazao?', promptLang: 'sr', options: ['Почему ты мне его не показал?', 'Почему ты не показал мне это?', 'Почему он не показал тебе меня?', 'Почему ты мне не показал их?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'njemu sam dao knjigu', ru: 'ему я дал книгу' },
            { sr: 'njega mi je dao', ru: 'его мне дал' },
            { sr: 'zašto si kasnio?', ru: 'почему ты опоздал?' },
            { sr: 'ovde se ne puši', ru: 'здесь не курят' },
          ] },
          { type: 'build', ru: 'Эту книгу я читал дважды.', sr: 'Ovu knjigu sam čitao dvaput.', extra: ['sam', 'je'] },
          { type: 'transform', sr: 'Dao sam mu ga.', ru: 'Я дал ему его.', instruction: 'Выделите «его»: начните с полной формы «Njega»', options: ['Njega sam mu dao.', 'Ga sam mu dao.', 'Njega mu sam dao.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l24',
        titleRu: 'Вводные: dakle, znači',
        titleSr: 'Uvodne reči: dakle, znači',
        insight:
          '«Dakle» = «итак», «znači» = «значит», «inače» = «иначе/кстати». Эти слова склеивают текст: Znači, dolaziš? (Значит, придёшь?) Dakle, počinjemo. (Итак, начинаем.)',
        exercises: [
          { type: 'choice', prompt: 'Значит, ты придёшь?', promptLang: 'ru', options: ['Znači, dolaziš?', 'Dakle, dolaziš li?', 'Inače, dolaziš?', 'Znači li, dolaziš?'], answer: 0 },
          { type: 'blank', ru: 'Итак, начинаем.', before: 'Dakle', after: ', počinjemo.', answer: 'Dakle', options: ['Dakle', 'Znači', 'Inače'] },
          { type: 'choice', prompt: 'Inače, gde si bio?', promptLang: 'sr', options: ['Кстати, где ты был?', 'Иначе, где ты был?', 'Значит, где ты был?', 'Итак, куда ты идёшь?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dakle', ru: 'итак' },
            { sr: 'znači', ru: 'значит' },
            { sr: 'inače', ru: 'иначе, кстати' },
            { sr: 'dakle, da vidimo', ru: 'итак, посмотрим' },
          ] },
          { type: 'build', ru: 'Значит, вы придёте завтра?', sr: 'Znači, dolazite sutra?', extra: ['da li', 'dakle'] },
          { type: 'transform', sr: 'Dolaziš sutra.', ru: 'Ты придёшь завтра.', instruction: 'Добавьте «значит»', options: ['Znači, dolaziš sutra.', 'Dolaziš znači, sutra.', 'Sutra znači dolaziš, da.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l25',
        titleRu: 'Вводные: naravno, možda',
        titleSr: 'Naravno, verovatno, možda',
        insight:
          '«Naravno» = «конечно», «verovatno» = «вероятно», «možda» = «возможно». Степень уверенности — важная часть B2-речи: «Verovatno će doći» (вероятно, придёт).',
        exercises: [
          { type: 'choice', prompt: 'Вероятно, он придёт', promptLang: 'ru', options: ['Verovatno će doći', 'Naravno da dolazi', 'Možda došao je', 'Verovatno dolazi je'], answer: 0 },
          { type: 'blank', ru: 'Возможно, пойдёт дождь.', before: 'Možda', after: ', padaće kiša.', answer: 'Možda', options: ['Možda', 'Naravno', 'Dakle'] },
          { type: 'choice', prompt: 'Naravno da znam', promptLang: 'sr', options: ['Конечно, я знаю', 'Возможно, знаю', 'Вероятно, знаю', 'Наверное, не знаю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'naravno', ru: 'конечно' },
            { sr: 'verovatno', ru: 'вероятно' },
            { sr: 'možda', ru: 'возможно, может быть' },
            { sr: 'sigurno', ru: 'наверняка' },
          ] },
          { type: 'build', ru: 'Вероятно, она права.', sr: 'Verovatno je u pravu.', extra: ['možda', 'će'] },
          { type: 'transform', sr: 'Doći će.', ru: 'Он придёт.', instruction: 'Сделайте вероятным', options: ['Verovatno će doći.', 'Naravno doći će.', 'Možda doći će.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l26',
        titleRu: 'Оценка: čini se da',
        titleSr: 'Čini se da',
        insight:
          '«Čini se da» = «кажется, что»: Čini se da je umoran. (Кажется, он устал.) Возвратное «se» здесь — часть конструкции. Ещё: «izgleda da» (похоже, что), «deluje da» (производит впечатление).',
        exercises: [
          { type: 'choice', prompt: 'Кажется, он устал', promptLang: 'ru', options: ['Čini se da je umoran', 'Čini da se je umoran', 'Se čini da umoran je', 'Izgleda se da je umoran'], answer: 0 },
          { type: 'blank', ru: 'Похоже, что идёт дождь.', before: 'Izgleda ', after: ' pada kiša.', answer: 'da', options: ['da', 'se', 'li'] },
          { type: 'choice', prompt: 'Čini se da dolazi kasno', promptLang: 'sr', options: ['Кажется, он придёт поздно', 'Он кажется поздним', 'Кажется, он опоздал вчера', 'Похоже, он уже пришёл'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čini se da', ru: 'кажется, что' },
            { sr: 'izgleda da', ru: 'похоже, что' },
            { sr: 'deluje da', ru: 'производит впечатление, что' },
            { sr: 'čini se da je kasno', ru: 'кажется, поздно' },
          ] },
          { type: 'build', ru: 'Кажется, что всё в порядке.', sr: 'Čini se da je sve u redu.', extra: ['izgleda', 'li'] },
          { type: 'transform', sr: 'On je umoran.', ru: 'Он устал.', instruction: 'Сделайте предположение: «кажется»', options: ['Čini se da je umoran.', 'Izgleda se da je umoran.', 'Čini da je se umoran.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l27',
        titleRu: 'Обобщение: ukratko, uopšte',
        titleSr: 'Ukratko, uopšte',
        insight:
          '«Ukratko» = «коротко говоря», «uopšte» = «вообще», «sve u svemu» = «в целом». Завершение мысли: Sve u svemu, sve je bilo dobro. (В общем, всё было хорошо.)',
        exercises: [
          { type: 'choice', prompt: 'Коротко говоря, всё прошло хорошо', promptLang: 'ru', options: ['Ukratko, sve je prošlo dobro', 'Uopšte, sve je dobro prošlo', 'Ukratko je, prošlo sve dobro', 'Sve ukratko je prošlo dobro'], answer: 0 },
          { type: 'blank', ru: 'В общем, я согласен.', before: 'Sve u ', after: ', slažem se.', answer: 'svemu', options: ['svemu', 'kratko', 'opšte'] },
          { type: 'choice', prompt: 'Uopšte nije teško', promptLang: 'sr', options: ['Вообще не сложно', 'Совсем сложно', 'Немного сложно', 'Очень легко было'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ukratko', ru: 'коротко говоря' },
            { sr: 'uopšte', ru: 'вообще' },
            { sr: 'sve u svemu', ru: 'в целом' },
            { sr: 'u stvari', ru: 'собственно говоря' },
          ] },
          { type: 'build', ru: 'В общем, всё хорошо.', sr: 'Sve u svemu, sve je dobro.', extra: ['ukratko', 'li'] },
          { type: 'transform', sr: 'Sve je bilo dobro.', ru: 'Всё было хорошо.', instruction: 'Добавьте «в общем»', options: ['Sve u svemu, sve je bilo dobro.', 'Ukratko sve, bilo je dobro.', 'Uopšte sve je bilo dobro je.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l28',
        titleRu: 'Вводные: практика',
        titleSr: 'Uvodne reči: vežba',
        insight:
          'Вводные слова — рамка текста: dakle/znači (вывод), naravno/verovatno/možda (уверенность), čini se (предположение), ukratko/uopšte (обобщение). Без них речь звучит рублено.',
        exercises: [
          { type: 'choice', prompt: 'Значит, всё решено?', promptLang: 'ru', options: ['Znači, sve je rešeno?', 'Dakle, sve rešeno je li?', 'Inače, sve je rešeno?', 'Možda, sve je rešeno?'], answer: 0 },
          { type: 'blank', ru: 'Кажется, всё в порядке.', before: 'Čini ', after: ' da je sve u redu.', answer: 'se', options: ['se', 'da', 'li'] },
          { type: 'choice', prompt: 'Verovatno neće doći', promptLang: 'sr', options: ['Вероятно, он не придёт', 'Возможно, он придёт', 'Конечно, он не придёт', 'Он, наверное, пришёл'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'znači, sve je rešeno', ru: 'значит, всё решено' },
            { sr: 'verovatno neće doći', ru: 'вероятно, не придёт' },
            { sr: 'uopšte nije važno', ru: 'вообще не важно' },
            { sr: 'ukratko, bio je uspeh', ru: 'коротко говоря, был успех' },
          ] },
          { type: 'build', ru: 'Возможно, она уже знает.', sr: 'Možda već zna.', extra: ['će', 'li'] },
          { type: 'transform', sr: 'Sve je dobro.', ru: 'Всё хорошо.', instruction: 'Сделайте предположением: «кажется»', options: ['Čini se da je sve dobro.', 'Znači, sve je dobro.', 'Ukratko je sve dobro.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l29',
        titleRu: 'Безличные: mora se',
        titleSr: 'Mora se, treba se',
        insight:
          'Безличные конструкции с «se»: Mora se raditi. (Надо работать. — буквально «работается».) «Treba se + инфинитив» — то же мягче. Никакого подлежащего — как русское «надо/нужно».',
        exercises: [
          { type: 'choice', prompt: 'Надо работать', promptLang: 'ru', options: ['Mora se raditi', 'Mora raditi se', 'Se mora raditi', 'Raditi se mora je'], answer: 0 },
          { type: 'blank', ru: 'Нужно учиться.', before: 'Treba ', after: ' učiti.', answer: 'se', options: ['se', 'da', 'li'] },
          { type: 'choice', prompt: 'Ne sme se pušiti', promptLang: 'sr', options: ['Нельзя курить', 'Курить нужно', 'Он не курит', 'Не кури!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mora se raditi', ru: 'надо работать' },
            { sr: 'treba se učiti', ru: 'нужно учиться' },
            { sr: 'ne sme se pušiti', ru: 'нельзя курить' },
            { sr: 'može se reći', ru: 'можно сказать' },
          ] },
          { type: 'build', ru: 'Надо рано вставать.', sr: 'Mora se rano ustajati.', extra: ['da', 'li'] },
          { type: 'transform', sr: 'Treba da radiš.', ru: 'Тебе нужно работать.', instruction: 'Сделайте безличным: «надо работать вообще»', options: ['Treba se raditi.', 'Treba raditi se.', 'Se treba da radiš.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l30',
        titleRu: 'Безличные: hladno mi je',
        titleSr: 'Hladno mi je',
        insight:
          'Состояние — через дательный: Hladno mi je. (Мне холодно.) Drago mi je. (Мне приятно.) Žao mi je. (Мне жаль.) Русская модель «мне + холодно» переносится один в один.',
        exercises: [
          { type: 'choice', prompt: 'Мне холодно', promptLang: 'ru', options: ['Hladno mi je', 'Ja sam hladan', 'Ja hladan sam', 'Hladno sam'], answer: 0 },
          { type: 'blank', ru: 'Мне жаль.', before: 'Žao ', after: ' je.', answer: 'mi', options: ['mi', 'ti', 'se'] },
          { type: 'choice', prompt: 'Drago mi je', promptLang: 'sr', options: ['Мне приятно', 'Я рад встрече', 'Мне жаль', 'Я доволен'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'hladno mi je', ru: 'мне холодно' },
            { sr: 'vrelo mi je', ru: 'мне жарко' },
            { sr: 'drago mi je', ru: 'мне приятно' },
            { sr: 'žao mi je', ru: 'мне жаль' },
          ] },
          { type: 'build', ru: 'Мне скучно.', sr: 'Dosadno mi je.', extra: ['se', 'sam'] },
          { type: 'transform', sr: 'Ja sam gladan.', ru: 'Я голоден.', instruction: 'Скажите безлично: «мне холодно»', options: ['Hladno mi je.', 'Hladan sam mi.', 'Mi je hladan.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l31',
        titleRu: 'Безличные с инфинитивом',
        titleSr: 'Lako je reći',
        insight:
          '«Lako je reći» (легко сказать), «teško je znati» (трудно знать), «važno je učiti» (важно учиться). Прилагательное + je + инфинитив — прямая калька русской модели «трудно знать».',
        exercises: [
          { type: 'choice', prompt: 'Легко сказать', promptLang: 'ru', options: ['Lako je reći', 'Je lako reći', 'Lako reći je se', 'Lako da se reče'], answer: 0 },
          { type: 'blank', ru: 'Трудно знать.', before: 'Teško ', after: ' znati.', answer: 'je', options: ['je', 'se', 'da'] },
          { type: 'choice', prompt: 'Važno je da dođeš', promptLang: 'sr', options: ['Важно, чтобы ты пришёл', 'Важно приходить', 'Ты важно пришёл', 'Важно, что ты пришёл'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'lako je reći', ru: 'легко сказать' },
            { sr: 'teško je znati', ru: 'трудно знать' },
            { sr: 'važno je učiti', ru: 'важно учиться' },
            { sr: 'interesantno je čitati', ru: 'интересно читать' },
          ] },
          { type: 'build', ru: 'Интересно читать.', sr: 'Interesantno je čitati.', extra: ['se', 'da'] },
          { type: 'transform', sr: 'Reći je lako.', ru: 'Сказать легко.', instruction: 'Перестройте: «легко сказать»', options: ['Lako je reći.', 'Je lako reći se.', 'Reći lako je da.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l32',
        titleRu: 'Безличные: практика',
        titleSr: 'Neoznačene rečenice: vežba',
        insight:
          'Три модели: «mora se + инфинитив» (надо), «hladno mi je» (состояние), «lako je + инфинитив» (оценка действия). Все — без подлежащего, как в русском.',
        exercises: [
          { type: 'choice', prompt: 'Надо рано вставать', promptLang: 'ru', options: ['Mora se rano ustajati', 'Mora rano ustajati se', 'Rano se mora ustajati je', 'Ustajati mora se rano je'], answer: 0 },
          { type: 'blank', ru: 'Мне весело.', before: 'Zabavno ', after: ' je.', answer: 'mi', options: ['mi', 'se', 'ti'] },
          { type: 'choice', prompt: 'Teško je sve znati', promptLang: 'sr', options: ['Трудно всё знать', 'Всё знать легко', 'Знать всё важно', 'Всё трудно знает'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mora se ići', ru: 'надо идти' },
            { sr: 'dobro mi je', ru: 'мне хорошо' },
            { sr: 'važno je da znaš', ru: 'важно, чтобы ты знал' },
            { sr: 'ne može se znati', ru: 'нельзя знать' },
          ] },
          { type: 'build', ru: 'Нельзя опаздывать.', sr: 'Ne sme se kasniti.', extra: ['da', 'mi'] },
          { type: 'transform', sr: 'Moram da radim.', ru: 'Я должен работать.', instruction: 'Сделайте безличным', options: ['Mora se raditi.', 'Mora raditi se.', 'Raditi mora se da.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l33',
        titleRu: 'Эмфаза: upravo, baš, čak',
        titleSr: 'Upravo, baš, čak',
        insight:
          '«Upravo» = «именно/как раз», «baš» = «именно/очень», «čak» = «даже»: Upravo o tome govorim. (Я как раз об этом говорю.) Čak i ja znam. (Даже я знаю.)',
        exercises: [
          { type: 'choice', prompt: 'Я как раз об этом говорю', promptLang: 'ru', options: ['Upravo o tome govorim', 'Baš o tome govorim li', 'Čak o tome govorim', 'Upravo govorim o tome je'], answer: 0 },
          { type: 'blank', ru: 'Даже я это знаю.', before: 'Čak i ja ', after: ' znam.', answer: 'to', options: ['to', 'se', 'li'] },
          { type: 'choice', prompt: 'Baš mi se sviđa', promptLang: 'sr', options: ['Мне очень нравится', 'Мне как раз нравится', 'Мне даже нравится', 'Мне совсем не нравится'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'upravo', ru: 'именно, как раз' },
            { sr: 'baš', ru: 'именно, очень' },
            { sr: 'čak', ru: 'даже' },
            { sr: 'čak i', ru: 'даже и' },
          ] },
          { type: 'build', ru: 'Это именно то, что мне нужно.', sr: 'To je upravo ono što mi treba.', extra: ['baš', 'li'] },
          { type: 'transform', sr: 'Znam to.', ru: 'Я это знаю.', instruction: 'Добавьте «даже»', options: ['Čak i ja znam to.', 'Baš znam to ja.', 'Upravo znam to ja.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l34',
        titleRu: 'Частицы: ipak, ionako',
        titleSr: 'Ipak, ionako, svejedno',
        insight:
          '«Ipak» = «всё-таки», «ionako» = «в любом случае», «svejedno» = «без разницы»: Ipak je došao. (Он всё-таки пришёл.) Svejedno mi je. (Мне без разницы.)',
        exercises: [
          { type: 'choice', prompt: 'Он всё-таки пришёл', promptLang: 'ru', options: ['Ipak je došao', 'Ionako je došao', 'Svejedno došao je', 'Ipak došao je on'], answer: 0 },
          { type: 'blank', ru: 'Мне без разницы.', before: 'Svejedno ', after: ' je.', answer: 'mi', options: ['mi', 'se', 'je'] },
          { type: 'choice', prompt: 'Ionako neće doći', promptLang: 'sr', options: ['Он в любом случае не придёт', 'Он всё-таки не пришёл', 'Ему всё равно не прийти', 'Он вряд ли придёт'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ipak', ru: 'всё-таки' },
            { sr: 'ionako', ru: 'в любом случае' },
            { sr: 'svejedno', ru: 'без разницы' },
            { sr: 'ipak je došao', ru: 'он всё-таки пришёл' },
          ] },
          { type: 'build', ru: 'Всё-таки это правда.', sr: 'Ipak je to istina.', extra: ['ionako', 'se'] },
          { type: 'transform', sr: 'Došao je.', ru: 'Он пришёл.', instruction: 'Добавьте «всё-таки»', options: ['Ipak je došao.', 'Ionako je došao.', 'Svejedno je došao.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l35',
        titleRu: 'Ограничение: samo, jedino, bar',
        titleSr: 'Samo, jedino, bar',
        insight:
          '«Samo» = «только», «jedino» = «единственно/лишь», «bar/barem» = «хотя бы»: Samo ti znaš. (Только ты знаешь.) Reci bar nešto. (Скажи хоть что-нибудь.)',
        exercises: [
          { type: 'choice', prompt: 'Только ты знаешь', promptLang: 'ru', options: ['Samo ti znaš', 'Jedino ti znaš', 'Bar ti znaš', 'Samo znaš ti li'], answer: 0 },
          { type: 'blank', ru: 'Скажи хотя бы что-нибудь.', before: 'Reci ', after: ' nešto.', answer: 'bar', options: ['bar', 'samo', 'jedino'] },
          { type: 'choice', prompt: 'Jedino on može', promptLang: 'sr', options: ['Только он может (единственный)', 'Он один умеет', 'Даже он может', 'Он может единственное'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'samo', ru: 'только' },
            { sr: 'jedino', ru: 'лишь, единственно' },
            { sr: 'bar / barem', ru: 'хотя бы' },
            { sr: 'ništa osim', ru: 'ничего, кроме' },
          ] },
          { type: 'build', ru: 'У меня есть только время.', sr: 'Imam samo vremena.', extra: ['bar', 'se'] },
          { type: 'transform', sr: 'Znaš sve.', ru: 'Ты знаешь всё.', instruction: 'Ограничьте: «только ты»', options: ['Samo ti znaš sve.', 'Jedino znaš ti sve.', 'Bar ti znaš sve.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l36',
        titleRu: 'Частицы: практика',
        titleSr: 'Rečce: vežba',
        insight:
          'Частицы — соль живой речи: upravo (как раз), baš (очень/именно), čak (даже), ipak (всё-таки), ionako (в любом случае), svejedno (без разницы), samo/jedino/bar (только/лишь/хотя бы).',
        exercises: [
          { type: 'choice', prompt: 'Даже дети это знают', promptLang: 'ru', options: ['Čak i deca to znaju', 'Baš deca to znaju', 'I deca čak znaju to', 'Deca čak to znaju li'], answer: 0 },
          { type: 'blank', ru: 'Мне всё равно.', before: 'Svejedno ', after: ' je.', answer: 'mi', options: ['mi', 'se', 'je'] },
          { type: 'choice', prompt: 'To je baš dobro', promptLang: 'sr', options: ['Это очень хорошо', 'Это как раз хорошо', 'Это даже хорошо', 'Это всё-таки хорошо'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čak i deca znaju', ru: 'даже дети знают' },
            { sr: 'ipak je istina', ru: 'это всё-таки правда' },
            { sr: 'ionako nećemo ići', ru: 'мы в любом случае не пойдём' },
            { sr: 'samo ovde', ru: 'только здесь' },
          ] },
          { type: 'build', ru: 'Это именно то, что я хотел.', sr: 'To je upravo ono što sam hteo.', extra: ['baš', 'li'] },
          { type: 'transform', sr: 'Znam.', ru: 'Я знаю.', instruction: 'Добавьте «даже я»', options: ['Čak i ja znam.', 'Baš ja znam.', 'Samo ja znam.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l37',
        titleRu: 'Эмоции + da: siguran sam da',
        titleSr: 'Siguran sam da',
        insight:
          'Прилагательные эмоций тянут «da»: Siguran sam da će doći. (Я уверен, что придёт.) Srećan sam što... (Я рад, что...) — «što» после оценки факта. «Siguran sam da» — твёрдая уверенность.',
        exercises: [
          { type: 'choice', prompt: 'Я уверен, что он придёт', promptLang: 'ru', options: ['Siguran sam da će doći', 'Siguran sam što će doći', 'Siguran da sam doći će', 'Sam siguran da doći će'], answer: 0 },
          { type: 'blank', ru: 'Я рад, что ты пришёл.', before: 'Srećan sam ', after: ' si došao.', answer: 'što', options: ['što', 'da li', 'li'] },
          { type: 'choice', prompt: 'Uveren sam da je tako', promptLang: 'sr', options: ['Я уверен, что это так', 'Я рад, что так', 'Мне кажется, что так', 'Я думаю, что так'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'siguran sam da', ru: 'я уверен, что' },
            { sr: 'srećan sam što', ru: 'я рад, что' },
            { sr: 'uveren sam da', ru: 'я убеждён, что' },
            { sr: 'ponosan sam što', ru: 'я горжусь тем, что' },
          ] },
          { type: 'build', ru: 'Я уверен, что всё будет хорошо.', sr: 'Siguran sam da će sve biti dobro.', extra: ['što', 'li'] },
          { type: 'transform', sr: 'On će doći.', ru: 'Он придёт.', instruction: 'Скажите: «Я уверен, что...»', options: ['Siguran sam da će doći.', 'Srećan sam što će doći.', 'Siguran sam da li će doći.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l38',
        titleRu: 'Bojim se da / drago mi je što',
        titleSr: 'Bojim se da, drago mi je',
        insight:
          '«Bojim se da + prezent» = «боюсь, что...» (Bojim se da će padati kiša — боюсь, что будет дождь). «Drago mi je što» = «рад, что». Заметь: «bojati se» само возвратное, а «da» после него — про содержание страха.',
        exercises: [
          { type: 'choice', prompt: 'Боюсь, что будет дождь', promptLang: 'ru', options: ['Bojim se da će padati kiša', 'Bojim da se će padati kiša', 'Bojim se što pada kiša', 'Se bojim da kiša pada'], answer: 0 },
          { type: 'blank', ru: 'Рад, что ты здесь.', before: 'Drago mi je ', after: ' si ovde.', answer: 'što', options: ['što', 'da', 'li'] },
          { type: 'choice', prompt: 'Bojim se da neću stići', promptLang: 'sr', options: ['Боюсь, что не успею', 'Боюсь опоздать вчера', 'Не боюсь, что успею', 'Боюсь, что ты не успеешь'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bojim se da', ru: 'боюсь, что' },
            { sr: 'drago mi je što', ru: 'рад, что' },
            { sr: 'bojim se da ne stignem', ru: 'боюсь, что не успею' },
            { sr: 'drago mi je što si tu', ru: 'рад, что ты здесь' },
          ] },
          { type: 'build', ru: 'Боюсь, что он не придёт.', sr: 'Bojim se da neće doći.', extra: ['što', 'li'] },
          { type: 'transform', sr: 'Neće stići.', ru: 'Он не успеет.', instruction: 'Скажите: «Боюсь, что...»', options: ['Bojim se da neće stići.', 'Drago mi je što neće stići.', 'Bojim da se neće stići.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l39',
        titleRu: 'Žao mi je što / hvala što',
        titleSr: 'Žao mi je što, hvala što',
        insight:
          '«Žao mi je što» = «жаль, что / мне жаль, что...», «hvala što» = «спасибо, что...»: Hvala što si došao. (Спасибо, что пришёл.) Вежливые формулы B2 — сразу готовые блоки.',
        exercises: [
          { type: 'choice', prompt: 'Спасибо, что пришёл', promptLang: 'ru', options: ['Hvala što si došao', 'Hvala da si došao', 'Hvala što došao si', 'Žao mi je što si došao'], answer: 0 },
          { type: 'blank', ru: 'Жаль, что ты не пришёл.', before: 'Žao mi je ', after: ' nisi došao.', answer: 'što', options: ['što', 'da', 'li'] },
          { type: 'choice', prompt: 'Hvala što si pomogao', promptLang: 'sr', options: ['Спасибо, что помог', 'Жаль, что помог', 'Спасибо за помощь завтра', 'Рад, что помог'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'žao mi je što', ru: 'жаль, что' },
            { sr: 'hvala što si došao', ru: 'спасибо, что пришёл' },
            { sr: 'žao mi je što nisi tu', ru: 'жаль, что тебя нет' },
            { sr: 'hvala što si pomogao', ru: 'спасибо, что помог' },
          ] },
          { type: 'build', ru: 'Жаль, что поздно.', sr: 'Žao mi je što je kasno.', extra: ['da', 'se'] },
          { type: 'transform', sr: 'Došao si.', ru: 'Ты пришёл.', instruction: 'Поблагодарите: «спасибо, что...»', options: ['Hvala što si došao.', 'Žao mi je što si došao.', 'Hvala da si došao.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l40',
        titleRu: 'Эмоции + придаточные: практика',
        titleSr: 'Emocije i rečenice: vežba',
        insight:
          'Модель: эмоция (siguran srećan drago žao bojim se) + da/što + факт. «Da» — после уверенности и страха, «što» — после оценки свершившегося факта.',
        exercises: [
          { type: 'choice', prompt: 'Я горжусь, что учу сербский', promptLang: 'ru', options: ['Ponosan sam što učim srpski', 'Ponosan sam da učim srpski', 'Siguran sam što učim srpski', 'Ponosan učim što srpski sam'], answer: 0 },
          { type: 'blank', ru: 'Боюсь, что будет поздно.', before: 'Bojim se ', after: ' će biti kasno.', answer: 'da', options: ['da', 'što', 'li'] },
          { type: 'choice', prompt: 'Žao mi je što nismo pričali', promptLang: 'sr', options: ['Жаль, что мы не поговорили', 'Рад, что мы поговорили', 'Жаль, что мы не говорим', 'Боюсь, что мы не говорили'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ponosan sam što', ru: 'горжусь, что' },
            { sr: 'bojim se da će biti kasno', ru: 'боюсь, что будет поздно' },
            { sr: 'siguran sam da je tako', ru: 'уверен, что так' },
            { sr: 'hvala što ste došli', ru: 'спасибо, что пришли (вы)' },
          ] },
          { type: 'build', ru: 'Спасибо, что вы пришли.', sr: 'Hvala što ste došli.', extra: ['da', 'si'] },
          { type: 'transform', sr: 'Učim srpski.', ru: 'Я учу сербский.', instruction: 'Скажите: «Я горжусь, что...»', options: ['Ponosan sam što učim srpski.', 'Siguran sam da učim srpski.', 'Ponosan sam da li učim srpski.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l41',
        titleRu: 'Рассказ: хронология',
        titleSr: 'Priča: hronologija',
        insight:
          'Скелет рассказа: prvo (сначала), zatim/onda (затем), posle toga (после этого), na kraju (в конце). С ними perfekt выстраивается в цепочку событий, как в русском «сначала... потом... наконец».',
        exercises: [
          { type: 'choice', prompt: 'Сначала мы поели, затем пошли', promptLang: 'ru', options: ['Prvo smo jeli, zatim smo pošli', 'Zatim smo jeli, prvo pošli', 'Prvo smo pošli, zatim jeli', 'Na kraju smo jeli, prvo pošli'], answer: 0 },
          { type: 'blank', ru: 'В конце мы пошли домой.', before: 'Na ', after: ', pošli smo kući.', answer: 'kraju', options: ['kraju', 'prvo', 'toga'] },
          { type: 'choice', prompt: 'Posle toga smo spavali', promptLang: 'sr', options: ['После этого мы спали', 'Перед этим мы спали', 'Затем мы поели', 'В конце мы спали'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'prvo', ru: 'сначала' },
            { sr: 'zatim / onda', ru: 'затем' },
            { sr: 'posle toga', ru: 'после этого' },
            { sr: 'na kraju', ru: 'в конце, наконец' },
          ] },
          { type: 'build', ru: 'Сначала я работал, затем отдыхал.', sr: 'Prvo sam radio, zatim sam se odmarao.', extra: ['na kraju', 'li'] },
          { type: 'transform', sr: 'Jeli smo. Pošli smo.', ru: 'Мы поели. Мы пошли.', instruction: 'Соедините: «сначала... затем»', options: ['Prvo smo jeli, zatim smo pošli.', 'Zatim smo jeli, prvo smo pošli.', 'Na kraju smo jeli, posle toga pošli.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l42',
        titleRu: 'Рассказ: причины и следствия',
        titleSr: 'Priča: uzrok i posledica',
        insight:
          '«Pa» = «и (поэтому)», «zato» = «поэтому», «stoga» = «вследствие этого»: Bilo je kasno, pa smo ostali. (Было поздно, поэтому остались.) Связка причина→следствие — хребет любого рассказа.',
        exercises: [
          { type: 'choice', prompt: 'Было поздно, поэтому мы остались', promptLang: 'ru', options: ['Bilo je kasno, pa smo ostali', 'Bilo je kasno, zato ostali smo', 'Bilo je kasno, stoga ostali', 'Kasno je bilo, pa ostali smo'], answer: 0 },
          { type: 'blank', ru: 'Шёл дождь, поэтому мы сидели дома.', before: 'Padala je kiša, ', after: ' smo sedeli kući.', answer: 'pa', options: ['pa', 'iako', 'čim'] },
          { type: 'choice', prompt: 'Nije bilo vremena, stoga nismo stigli', promptLang: 'sr', options: ['Не было времени, поэтому не успели', 'Было время, но не успели', 'Не было времени, хотя успели', 'Времени не было, и успели'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pa', ru: 'и, поэтому' },
            { sr: 'zato', ru: 'поэтому' },
            { sr: 'stoga', ru: 'вследствие этого' },
            { sr: 'zbog toga', ru: 'из-за этого' },
          ] },
          { type: 'build', ru: 'Я устал, поэтому лёг спать.', sr: 'Umoran sam, pa sam legao da spavam.', extra: ['iako', 'li'] },
          { type: 'transform', sr: 'Bilo je kasno. Ostali smo.', ru: 'Было поздно. Мы остались.', instruction: 'Соедините следствием (pa)', options: ['Bilo je kasno, pa smo ostali.', 'Ostali smo, pa je bilo kasno.', 'Iako je bilo kasno, pa ostali.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l43',
        titleRu: 'Рассказ: прошлое vs настоящее',
        titleSr: 'Pre i sada',
        insight:
          'Сопоставление времён: «Ranije... sada...» (Раньше... сейчас...), «više ne» (больше не): Ranije sam pušio, sada više ne. (Раньше я курил, сейчас больше нет.) Контраст — простой способ говорить длинно.',
        exercises: [
          { type: 'choice', prompt: 'Раньше я жил в Москве, сейчас — в Белграде', promptLang: 'ru', options: ['Ranije sam živeo u Moskvi, sada u Beogradu', 'Sada sam živeo u Moskvi, ranije u Beogradu', 'Ranije živim u Moskvi, sada u Beogradu', 'Ranije sam živeo Beograd, sada Moskva'], answer: 0 },
          { type: 'blank', ru: 'Раньше я курил, больше нет.', before: 'Ranije sam pušio, sada ', after: ' ne.', answer: 'više', options: ['više', 'ne', 'samo'] },
          { type: 'choice', prompt: 'Nekada je bilo drugačije', promptLang: 'sr', options: ['Когда-то было иначе', 'Сейчас всё иначе', 'Раньше не было иначе', 'Всегда было так же'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ranije', ru: 'раньше' },
            { sr: 'sada', ru: 'сейчас' },
            { sr: 'više ne', ru: 'больше не' },
            { sr: 'nekada', ru: 'когда-то' },
          ] },
          { type: 'build', ru: 'Раньше я не говорил по-сербски.', sr: 'Ranije nisam govorio srpski.', extra: ['sada', 'li'] },
          { type: 'transform', sr: 'Sada radim u banci.', ru: 'Сейчас я работаю в банке.', instruction: 'Добавьте контраст: «раньше — в школе»', options: ['Ranije sam radio u školi, sada u banci.', 'Sada sam radio u školi, ranije u banci.', 'Ranije radim u školi, sada banci.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l44',
        titleRu: 'Связный текст: практика',
        titleSr: 'Povezan tekst: vežba',
        insight:
          'Соберите рассказ: хронология (prvo, zatim, na kraju) + причины (pa, zato) + контраст (ranije, sada). Это каркас монолога на B2.',
        exercises: [
          { type: 'choice', prompt: 'Сначала учился, затем работал, в конце отдыхал', promptLang: 'ru', options: ['Prvo sam učio, zatim radio, na kraju odmarao', 'Na kraju učio, prvo radio, zatim odmarao', 'Prvo radio, zatim učio, na kraju spavao', 'Zatim učio, prvo odmarao, na kraju radio'], answer: 0 },
          { type: 'blank', ru: 'Было поздно, поэтому лёг.', before: 'Bilo je kasno, ', after: ' sam legao.', answer: 'pa', options: ['pa', 'iako', 'dok'] },
          { type: 'choice', prompt: 'Ranije nisam razumeo, sada razumem', promptLang: 'sr', options: ['Раньше не понимал, сейчас понимаю', 'Раньше понимал, сейчас нет', 'Сейчас не понимаю, раньше да', 'Всегда понимал'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'prvo sam učio', ru: 'сначала я учился' },
            { sr: 'bilo je kasno, pa sam legao', ru: 'было поздно, поэтому лёг' },
            { sr: 'ranije nisam znao', ru: 'раньше я не знал' },
            { sr: 'na kraju smo stigli', ru: 'в конце мы успели' },
          ] },
          { type: 'build', ru: 'Сначала было трудно, затем легче.', sr: 'Prvo je bilo teško, zatim lakše.', extra: ['na kraju', 'li'] },
          { type: 'transform', sr: 'Učio sam. Radio sam. Odmarao sam.', ru: 'Учился. Работал. Отдыхал.', instruction: 'Соедините в рассказ', options: ['Prvo sam učio, zatim radio, na kraju odmarao.', 'Na kraju učio, zatim radio, prvo odmarao.', 'Prvo odmarao, zatim učio, pa radio.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l45',
        titleRu: 'Письмо: формальное',
        titleSr: 'Poslovno pismo',
        insight:
          'Формальное письмо: «Poštovani,» (Уважаемые,) — обращение; «U prilogu šaljem» (Прилагаю); «Srdačan pozdrav,» (С уважением,) — подпись. Канцелярит сербского близок русскому деловому стилю.',
        exercises: [
          { type: 'choice', prompt: 'Уважаемые,', promptLang: 'ru', options: ['Poštovani,', 'Dragi,', 'Zdravo,', 'Srdačan pozdrav,'], answer: 0 },
          { type: 'blank', ru: 'Прилагаю документ.', before: 'U prilogu ', after: ' dokument.', answer: 'šaljem', options: ['šaljem', 'pišem', 'čitam'] },
          { type: 'choice', prompt: 'Srdačan pozdrav', promptLang: 'sr', options: ['С уважением (подпись)', 'Сердечный привет (начало)', 'Дорогой друг', 'До свидания'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'poštovani,', ru: 'уважаемые, (обращение)' },
            { sr: 'u prilogu šaljem', ru: 'прилагаю' },
            { sr: 'srdačan pozdrav,', ru: 'с уважением, (подпись)' },
            { sr: 'u vezi sa vašim pismom', ru: 'в связи с вашим письмом' },
          ] },
          { type: 'build', ru: 'С уважением,', sr: 'Srdačan pozdrav,', extra: ['poštovani', 'drag'] },
          { type: 'transform', sr: 'Zdravo, Ana!', ru: 'Привет, Ана!', instruction: 'Сделайте формальным', options: ['Poštovana Ana,', 'Dragi Ana,', 'Srdačan pozdrav, Ana!'], answer: 0 },
        ],
      },
      {
        id: 's5u1l46',
        titleRu: 'Письмо: неформальное',
        titleSr: 'Prijateljsko pismo',
        insight:
          'Неформальное: «Dragi Marko,» (Дорогой Марко,) — обращение; «Pišem ti da ti kažem» (Пишу, чтобы сказать); «Pozdrav,» / «Vidimo se!» (Целую / До встречи!) — подпись. Теплее и короче, чем формальное.',
        exercises: [
          { type: 'choice', prompt: 'Дорогой Марко,', promptLang: 'ru', options: ['Dragi Marko,', 'Poštovani Marko,', 'Srdačan Marko,', 'Zdravo gospodine Marko,'], answer: 0 },
          { type: 'blank', ru: 'Пишу, чтобы сказать тебе новость.', before: 'Pišem ti ', after: ' ti kažem novost.', answer: 'da', options: ['da', 'što', 'li'] },
          { type: 'choice', prompt: 'Vidimo se!', promptLang: 'sr', options: ['До встречи!', 'С уважением!', 'Увидимся завтра утром!', 'Прощайте!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dragi marko,', ru: 'дорогой Марко,' },
            { sr: 'pišem ti da ti kažem', ru: 'пишу, чтобы сказать тебе' },
            { sr: 'vidimo se!', ru: 'до встречи!' },
            { sr: 'pozdrav,', ru: 'привет, (подпись)' },
          ] },
          { type: 'build', ru: 'Пишу тебе из Белграда.', sr: 'Pišem ti iz Beograda.', extra: ['da', 'šaljem'] },
          { type: 'transform', sr: 'Poštovani,', ru: 'Уважаемые,', instruction: 'Сделайте неформальным (друг)', options: ['Dragi prijatelju,', 'Poštovani prijatelju,', 'Srdačan prijatelju,'], answer: 0 },
        ],
      },
      {
        id: 's5u1l47',
        titleRu: 'Формальная просьба: biste li mogli',
        titleSr: 'Biste li mogli...',
        insight:
          'Вежливая просьба: «Biste li mogli da...?» (Не могли бы вы...?) или «Da li biste mogli da...?». Для «мы» — «Bismo li mogli da...?»: Bismo li mogli da se čujemo sutra? (Не могли бы мы созвониться завтра?)',
        exercises: [
          { type: 'choice', prompt: 'Не могли бы вы ответить?', promptLang: 'ru', options: ['Biste li mogli da mi odgovorite?', 'Da li ste mogli odgovoriti?', 'Mogli biste da odgovorite li?', 'Biste li da mogli odgovorite?'], answer: 0 },
          { type: 'blank', ru: 'Не могли бы вы прислать документ?', before: 'Da li biste mogli da ', after: ' dokument?', answer: 'pošaljete', options: ['pošaljete', 'šaljete li', 'posalo'] },
          { type: 'choice', prompt: 'Bismo li mogli da se čujemo sutra?', promptLang: 'sr', options: ['Не могли бы мы созвониться завтра?', 'Мы слышимся завтра?', 'Не могли бы вы услышать завтра?', 'Хотел бы созвониться вчера'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'biste li mogli da odgovorite', ru: 'не могли бы вы ответить' },
            { sr: 'da li biste mogli da pošaljete', ru: 'не могли бы вы прислать' },
            { sr: 'bismo li mogli da se čujemo', ru: 'не могли бы мы созвониться' },
            { sr: 'bio bih zahvalan', ru: 'был бы благодарен' },
          ] },
          { type: 'build', ru: 'Я был бы благодарен за ответ.', sr: 'Bio bih zahvalan za odgovor.', extra: ['bih', 'li'] },
          { type: 'transform', sr: 'Pošaljite dokument.', ru: 'Пришлите документ.', instruction: 'Сделайте вежливой просьбой', options: ['Biste li mogli da pošaljete dokument?', 'Pošaljite dokument, molim vas li.', 'Da li šaljete dokument?'], answer: 0 },
        ],
      },
      {
        id: 's5u1l48',
        titleRu: 'Извинение и благодарность',
        titleSr: 'Izvinjenje i zahvala',
        insight:
          '«Izvinjavam se što...» (Извиняюсь, что...), «Hvala na + lokativ» (Спасибо за...): Hvala na pomoći. (Спасибо за помощь.) «Žao mi je što kasnim» — опоздал. Три формулы закрывают 90% делового этикета.',
        exercises: [
          { type: 'choice', prompt: 'Спасибо за помощь', promptLang: 'ru', options: ['Hvala na pomoći', 'Hvala za pomoć', 'Hvala pomoći', 'Izvinjavam se na pomoći'], answer: 0 },
          { type: 'blank', ru: 'Извиняюсь, что опоздал.', before: 'Izvinjavam ', after: ' što kasnim.', answer: 'se', options: ['se', 'mi', 'da'] },
          { type: 'choice', prompt: 'Hvala na pozivu', promptLang: 'sr', options: ['Спасибо за приглашение', 'Спасибо, что позвали', 'Извините за звонок', 'Спасибо за помощь'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'izvinjavam se što', ru: 'извиняюсь, что' },
            { sr: 'hvala na pomoći', ru: 'спасибо за помощь' },
            { sr: 'žao mi je što kasnim', ru: 'извините, что опаздываю' },
            { sr: 'hvala na pozivu', ru: 'спасибо за приглашение' },
          ] },
          { type: 'build', ru: 'Спасибо за приглашение.', sr: 'Hvala na pozivu.', extra: ['za', 'se'] },
          { type: 'transform', sr: 'Kasnim.', ru: 'Я опаздываю.', instruction: 'Извинитесь: «извиняюсь, что...»', options: ['Izvinjavam se što kasnim.', 'Hvala što kasnim.', 'Žao mi je da kasnim.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l49',
        titleRu: 'Мнение: po mom mišljenju',
        titleSr: 'Po mom mišljenju',
        insight:
          '«Po mom mišljenju» = «по моему мнению», «mislim da» = «думаю, что», «čini mi se da» = «мне кажется». Градация от субъективного к осторожному — важна в дискуссии на B2.',
        exercises: [
          { type: 'choice', prompt: 'По моему мнению, это верно', promptLang: 'ru', options: ['Po mom mišljenju, to je tačno', 'Po meni mislim, to tačno je', 'Mislim mišljenju, to je tačno', 'Čini mi mišljenje da je tačno'], answer: 0 },
          { type: 'blank', ru: 'Мне кажется, что это важно.', before: 'Čini mi ', after: ' da je to važno.', answer: 'se', options: ['se', 'da', 'li'] },
          { type: 'choice', prompt: 'Mislim da si u pravu', promptLang: 'sr', options: ['Думаю, ты прав', 'Мне кажется, ты неправ', 'По моему мнению, ты прав всегда', 'Я знаю, что ты прав'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'po mom mišljenju', ru: 'по моему мнению' },
            { sr: 'mislim da', ru: 'думаю, что' },
            { sr: 'čini mi se da', ru: 'мне кажется, что' },
            { sr: 'po meni', ru: 'по-моему' },
          ] },
          { type: 'build', ru: 'По-моему, это важно.', sr: 'Po meni, to je važno.', extra: ['mislim', 'se'] },
          { type: 'transform', sr: 'To je važno.', ru: 'Это важно.', instruction: 'Сделайте мнением: «по моему мнению»', options: ['Po mom mišljenju, to je važno.', 'Mislim mišljenju da je važno.', 'Čini mi da se to važno.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l50',
        titleRu: 'Согласие и спор: slažem se',
        titleSr: 'Slažem se, ne bih rekao',
        insight:
          'Согласие: «Slažem se.» (Согласен.) «U pravu si.» (Ты прав.) Мягкое несогласие: «Ne bih rekao.» (Не сказал бы.) «Delimično se slažem.» (Отчасти согласен.) B2 — это умение спорить вежливо.',
        exercises: [
          { type: 'choice', prompt: 'Я согласен', promptLang: 'ru', options: ['Slažem se', 'Slažem ja', 'Se slažem', 'U pravu sam se'], answer: 0 },
          { type: 'blank', ru: 'Отчасти согласен.', before: 'Delimično ', after: ' se slažem.', answer: 'se', options: ['se', 'li', 'da'] },
          { type: 'choice', prompt: 'Ne bih rekao', promptLang: 'sr', options: ['Не сказал бы (мягкое несогласие)', 'Не говорил', 'Не буду говорить', 'Не скажи'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'slažem se', ru: 'согласен' },
            { sr: 'u pravu si', ru: 'ты прав' },
            { sr: 'ne bih rekao', ru: 'не сказал бы' },
            { sr: 'delimično se slažem', ru: 'отчасти согласен' },
          ] },
          { type: 'build', ru: 'Ты прав.', sr: 'U pravu si.', extra: ['se', 'bih'] },
          { type: 'transform', sr: 'Ne slažem se.', ru: 'Я не согласен.', instruction: 'Смягчите: «отчасти согласен»', options: ['Delimično se slažem.', 'Slažem se delimično li.', 'Ne bih se delimično složio.'], answer: 0 },
        ],
      },
      {
        id: 's5u1l51',
        titleRu: 'Итоговая практика модуля',
        titleSr: 'Završna vežba',
        insight:
          'Весь модуль в одном уроке: косвенная речь, koji/čiji, связки (zato što, iako, da bih), клитики на втором месте, безличные конструкции, частицы, письмо и дискуссия. Это синтаксис B2.',
        exercises: [
          { type: 'choice', prompt: 'Он сказал, что придёт, хотя был занят', promptLang: 'ru', options: ['Rekao je da će doći, iako je bio zauzet', 'Rekao je da dolazi, zato što je zauzet', 'Iako je zauzet, rekao da dolazi li', 'Rekao da će doći, pa bio zauzet'], answer: 0 },
          { type: 'blank', ru: 'Друг, с которым я говорил, сказал, что придёт.', before: 'Prijatelj s kojim sam razgovarao rekao je ', after: ' će doći.', answer: 'da', options: ['da', 'što', 'li'] },
          { type: 'choice', prompt: 'Knjigu koju si mi dao pročitao sam', promptLang: 'sr', options: ['Книгу, которую ты мне дал, я прочитал', 'Книгу, которую я дал, ты прочитал', 'Книгу, которую ты дал, я читаю', 'Ты дал книгу, которую я прочитал'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'rekao je da će doći', ru: 'он сказал, что придёт' },
            { sr: 'prijatelj s kojim sam govorio', ru: 'друг, с которым я говорил' },
            { sr: 'iako je kasno, ostajem', ru: 'хотя поздно, остаюсь' },
            { sr: 'hvala što si došao', ru: 'спасибо, что пришёл' },
          ] },
          { type: 'build', ru: 'Надо сказать, что я согласен.', sr: 'Mora se reći da se slažem.', extra: ['li', 'bih'] },
          { type: 'transform', sr: 'On kaže: "Dolazim." Ja kažem: "Slažem se."', ru: 'Он говорит: «Приду». Я говорю: «Согласен».', instruction: 'Передайте косвенно с «da»', options: ['Rekao je da dolazi, a ja sam rekao da se slažem.', 'On kaže da dolazim, a ja slažem se.', 'Rekao je da dolazi, pa se slažem ja li.'], answer: 0 },
        ],
      },
    ],
  },
];
