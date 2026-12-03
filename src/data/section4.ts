import type { Theme } from '../types';

// Section 4 — Модуль 5 (B1): «Kondicional, причастия и se-глаголы».
// Ось: kondicional (bih + причастие), glagolski prilozi (причастия/деепричастия),
// se-глаголы углублённо, предлоги + падежи, связки и придаточные.
// Идентификаторы уроков сохранены (s4u1l1..l60).

export const section4Units: Theme[] = [
  {
    id: 's4u1',
    titleRu: 'Kondicional и причастия',
    titleSr: 'Kondicional i prilozi',
    icon: 'Wand2',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Kondicional: bih + причастие',
        paragraphs: [
          'Условное наклонение: bi (bih/bi/bi/bismo/biste/bi) + причастие: ja bih čitao (я бы читал), ona bi radila (она бы работала).',
          'Желания: voleo bih da... = «мне бы хотелось, чтобы...».',
        ],
        examples: [
          { sr: 'Ja bih čitao knjigu.', ru: 'Я бы читал книгу.' },
          { sr: 'Ona bi došla.', ru: 'Она бы пришла.' },
          { sr: 'Voleo bih da idem.', ru: 'Мне бы хотелось пойти.' },
          { sr: 'Da li bi došao?', ru: 'Ты бы пришёл?' },
        ],
      },
      {
        heading: 'Причастия и деепричастия',
        paragraphs: [
          'Деепричастие настоящего: čitajući (читая), učeći (учась) — от 3-го лица мн.ч. + -ći.',
          'Деепричастие прошедшего: pročitavši (прочитав), uzavši (взяв) — от инфинитива + -vši.',
        ],
        examples: [
          { sr: 'Čitajući knjigu, učim srpski.', ru: 'Читая книгу, учусь сербскому.' },
          { sr: 'Pročitavši pismo, otišao je.', ru: 'Прочитав письмо, он ушёл.' },
          { sr: 'Uzavši novac, otišla je.', ru: 'Взяв деньги, она ушла.' },
        ],
      },
      {
        heading: 'Причастие страдательного залога: -n/-t',
        paragraphs: [
          'Страдательное причастие: napisano (написано), pročitano (прочитано), kupljeno (куплено). С jesam: knjiga je napisana (книга написана).',
        ],
        examples: [
          { sr: 'Knjiga je napisana.', ru: 'Книга написана.' },
          { sr: 'Pismo je poslato.', ru: 'Письмо отправлено.' },
          { sr: 'Kuća je kupljena.', ru: 'Дом куплен.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's4u1l1',
        titleRu: 'Kondicional: ja bih čitao',
        titleSr: 'Kondicional',
        insight:
          'Условное наклонение: bi + причастие — ja bih čitao (я бы читал). «Bi» — клитика от biti, стоит на втором месте. Причастие согласуется по роду, как в perfektu: ja bih čitao/čitala.',
        exercises: [
          { type: 'choice', prompt: 'Я бы читал (муж.)', promptLang: 'ru', options: ['Ja bih čitao', 'Ja sam čitao', 'Ja ću čitati', 'Ja čitam'], answer: 0 },
          { type: 'blank', ru: 'Я бы читала (жен.).', before: 'Ja bih ', after: ' knjigu.', answer: 'čitala', options: ['čitao', 'čitala', 'čitali'] },
          { type: 'choice', prompt: 'On bi došao', promptLang: 'sr', options: ['Он бы пришёл', 'Он пришёл', 'Он придёт', 'Я бы пришёл'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ja bih čitao', ru: 'я бы читал (муж.)' },
            { sr: 'ja bih čitala', ru: 'я бы читала (жен.)' },
            { sr: 'on bi došao', ru: 'он бы пришёл' },
            { sr: 'ona bi došla', ru: 'она бы пришла' },
          ] },
          { type: 'build', ru: 'Я бы работал завтра.', sr: 'Ja bih radio sutra.', extra: ['sam', 'ću'] },
          { type: 'transform', sr: 'Ja sam čitao.', ru: 'Я читал.', instruction: 'Сделайте «я бы читал»', options: ['Ja bih čitao.', 'Ja sam bih čitao.', 'Ja čitao bih.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l2',
        titleRu: 'Kondicional: лица bi',
        titleSr: 'Kondicional: lica',
        insight:
          'Клитика bi меняется по лицам: bih (я), bi (ты/он/она), bismo (мы), biste (вы), bi (они): ja bih, ti bi, on bi, mi bismo, vi biste, oni bi. Запомни bismo/biste — остальные «bi».',
        exercises: [
          { type: 'blank', ru: 'Мы бы работали.', before: 'Mi ', after: ' radili.', answer: 'bismo', options: ['bih', 'bismo', 'bi'] },
          { type: 'blank', ru: 'Вы бы читали.', before: 'Vi ', after: ' čitali.', answer: 'biste', options: ['bi', 'biste', 'bih'] },
          { type: 'choice', prompt: 'Oni bi učili', promptLang: 'sr', options: ['Они бы учились', 'Мы бы учились', 'Вы бы учились', 'Я бы учился'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bih', ru: 'я бы' },
            { sr: 'bi', ru: 'ты/он/она бы' },
            { sr: 'bismo', ru: 'мы бы' },
            { sr: 'biste', ru: 'вы бы' },
          ] },
          { type: 'build', ru: 'Мы бы пошли.', sr: 'Mi bismo išli.', extra: ['bi', 'bih'] },
          { type: 'transform', sr: 'On bi radio.', ru: 'Он бы работал.', instruction: 'Сделайте «мы бы работали»', options: ['Mi bismo radili.', 'Mi bi radili.', 'Mi bih radili.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l3',
        titleRu: 'Желания: voleo bih',
        titleSr: 'Želje: voleo bih',
        insight:
          'Вежливое желание: voleo bih da + презент: «Voleo bih da idem» = «Мне бы хотелось пойти». «Volela bih» — женская форма. Это самая вежливая просьба в сербском.',
        exercises: [
          { type: 'choice', prompt: 'Мне бы хотелось пойти', promptLang: 'ru', options: ['Voleo bih da idem', 'Hoću da idem', 'Moram da idem', 'Idem'], answer: 0 },
          { type: 'blank', ru: 'Мне бы хотелось пить (жен.).', before: 'Volela bih da ', after: '.', answer: 'pijem', options: ['pijem', 'piješ', 'pije'] },
          { type: 'choice', prompt: 'Voleo bih da učim srpski', promptLang: 'sr', options: ['Мне бы хотелось учить сербский', 'Я учу сербский', 'Я буду учить сербский', 'Я учил сербский'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'voleo bih', ru: 'мне бы хотелось (муж.)' },
            { sr: 'volela bih', ru: 'мне бы хотелось (жен.)' },
            { sr: 'voleo bih da idem', ru: 'хотелось бы пойти' },
            { sr: 'volela bih da pijem', ru: 'хотелось бы пить' },
          ] },
          { type: 'build', ru: 'Мне бы хотелось работать.', sr: 'Voleo bih da radim.', extra: ['bih', 'sam'] },
          { type: 'transform', sr: 'Hoću da idem.', ru: 'Я хочу пойти.', instruction: 'Сделайте вежливое желание', options: ['Voleo bih da idem.', 'Moram da idem.', 'Idem.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l4',
        titleRu: 'Kondicional: вопрос da li bi',
        titleSr: 'Kondicional: pitanje',
        insight:
          'Вопрос с kondicional: Da li bi došao? (ты бы пришёл?) — «bi» остаётся после «da li». Короткая форма: Bi li došao? Разговорно чаще «Da li bi...».',
        exercises: [
          { type: 'transform', sr: 'Ti bi došao.', ru: 'Ты бы пришёл.', instruction: 'Сделайте вопрос', options: ['Da li bi došao?', 'Bi li da došao?', 'Da došao bi?'], answer: 0 },
          { type: 'choice', prompt: 'Da li bi pomogao?', promptLang: 'sr', options: ['Ты бы помог?', 'Ты помог?', 'Ты поможешь?', 'Я бы помог'], answer: 0 },
          { type: 'blank', ru: 'Вы бы помогли?', before: 'Da li ', after: ' pomogli?', answer: 'biste', options: ['bi', 'biste', 'bismo'] },
          { type: 'match', pairs: [
            { sr: 'Da li bi došao?', ru: 'ты бы пришёл?' },
            { sr: 'Da li biste pomogli?', ru: 'вы бы помогли?' },
            { sr: 'Da li bi ona došla?', ru: 'она бы пришла?' },
            { sr: 'Da li bismo išli?', ru: 'мы бы пошли?' },
          ] },
          { type: 'build', ru: 'Ты бы помог?', sr: 'Da li bi pomogao?', extra: ['bi', 'pomogao'] },
          { type: 'minimal-pair', ru: 'Она бы пришла?', options: ['Da li bi ona došla?', 'Da li bi on došla?'], answer: 0 },
        ],
      },
      {
        id: 's4u1l5',
        titleRu: 'Условие: ako + prezent',
        titleSr: 'Ako + prezent',
        insight:
          'Реальное условие: ako + prezent, glavna rečenica u futuru: Ako učiš, naučićeš (если будешь учиться — выучишь). Как в русском: «если учишь — выучишь».',
        exercises: [
          { type: 'choice', prompt: 'Если будешь учиться, выучишь', promptLang: 'ru', options: ['Ako učiš, naučićeš', 'Ako ćeš učiti, naučićeš', 'Ako učiš, naučio si'], answer: 0 },
          { type: 'blank', ru: 'Если пойдёшь, я приду.', before: 'Ako ', after: ', ja ću doći.', answer: 'ideš', options: ['ideš', 'ćeš ići', 'si išao'] },
          { type: 'choice', prompt: 'Ako učiš, naučićeš', promptLang: 'sr', options: ['Если учишься — выучишь', 'Если учился — выучил', 'Если будешь учиться — выучишь', 'Если учишься — учился'], answer: 2 },
          { type: 'match', pairs: [
            { sr: 'ako', ru: 'если' },
            { sr: 'Ako učiš, naučićeš.', ru: 'Если учишься — выучишь.' },
            { sr: 'Ako ideš, i ja idem.', ru: 'Если идёшь — и я иду.' },
            { sr: 'Ako dođe, bićemo srećni.', ru: 'Если придёт — будем счастливы.' },
          ] },
          { type: 'build', ru: 'Если читаешь, понимаешь.', sr: 'Ako čitaš, razumeš.', extra: ['ako', 'ćeš'] },
          { type: 'transform', sr: 'Učiš srpski.', ru: 'Ты учишь сербский.', instruction: 'Сделайте «если учишься, выучишь»', options: ['Ako učiš, naučićeš.', 'Ako učiš, naučio si.', 'Ako si učio, naučićeš.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l6',
        titleRu: 'Условие: ako + kondicional',
        titleSr: 'Ako + kondicional',
        insight:
          'Нереальное условие: ako + kondicional в обеих частях: Ako bi učio, naučio bi (если бы учился — выучил бы). Русское «если бы» — точный аналог.',
        exercises: [
          { type: 'choice', prompt: 'Если бы учился, выучил бы', promptLang: 'ru', options: ['Ako bi učio, naučio bi', 'Ako učiš, naučićeš', 'Ako bi učio, naučićeš'], answer: 0 },
          { type: 'blank', ru: 'Если бы пошёл, я бы пришёл.', before: 'Ako bi ', after: ', ja bih došao.', answer: 'išao', options: ['ideš', 'išao', 'ići'] },
          { type: 'choice', prompt: 'Ako bi učio, naučio bi', promptLang: 'sr', options: ['Если бы учился, выучил бы', 'Если учишься, выучишь', 'Если учился, выучил'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'Ako bi učio, naučio bi.', ru: 'Если бы учился — выучил бы.' },
            { sr: 'Ako bi išao, ja bih došao.', ru: 'Если бы пошёл — я бы пришёл.' },
            { sr: 'Ako bi radila, bila bi srećna.', ru: 'Если бы работала — была бы счастлива.' },
            { sr: 'ako', ru: 'если' },
          ] },
          { type: 'build', ru: 'Если бы работал, был бы богат.', sr: 'Ako bi radio, bio bih bogat.', extra: ['bismo', 'sam'] },
          { type: 'transform', sr: 'Ako učiš, naučićeš.', ru: 'Если учишься — выучишь.', instruction: 'Сделайте нереальное условие', options: ['Ako bi učio, naučio bi.', 'Ako učiš, naučio bi.', 'Ako bi učio, naučićeš.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l7',
        titleRu: 'Деепричастие настоящего: čitajući',
        titleSr: 'Glagolski prilog sadašnji',
        insight:
          'Деепричастие «читая»: от 3-го лица мн.ч. + -ći: čitaju → čitajući, uče → učeći, jedu → jedući. Действие одновременное главному: Čitajući, učim srpski (читая, учусь сербскому).',
        exercises: [
          { type: 'choice', prompt: 'Деепричастие от «čitati»', promptLang: 'ru', options: ['čitajući', 'čitao', 'čitavši'], answer: 0 },
          { type: 'choice', prompt: 'Деепричастие от «učiti»', promptLang: 'ru', options: ['učeći', 'učio', 'učivši'], answer: 0 },
          { type: 'blank', ru: 'Читая, я учусь сербскому.', before: '', after: ', učim srpski.', answer: 'Čitajući', options: ['Čitajući', 'Čitao', 'Čitavši'] },
          { type: 'match', pairs: [
            { sr: 'čitajući', ru: 'читая' },
            { sr: 'učeći', ru: 'учась' },
            { sr: 'jedući', ru: 'едя' },
            { sr: 'pišući', ru: 'пиша' },
          ] },
          { type: 'build', ru: 'Слушая, я учусь.', sr: 'Slušajući, učim.', extra: ['slušao', 'slušavši'] },
          { type: 'minimal-pair', ru: 'Учась', options: ['učeći', 'učioći'], answer: 0 },
        ],
      },
      {
        id: 's4u1l8',
        titleRu: 'Деепричастие прошедшего: pročitavši',
        titleSr: 'Glagolski prilog prošli',
        insight:
          'Деепричастие «прочитав»: инфинитив без -ti + -vši: pročitati → pročitavši, uzeti → uzavši. Действие ЗАВЕРШЕНО до главного: Pročitavši pismo, otišao je (прочитав письмо, он ушёл).',
        exercises: [
          { type: 'choice', prompt: 'Деепричастие от «pročitati»', promptLang: 'ru', options: ['pročitavši', 'pročitao', 'pročitajući'], answer: 0 },
          { type: 'choice', prompt: 'Деепричастие от «uzeti»', promptLang: 'ru', options: ['uzavši', 'uzeo', 'uzimajući'], answer: 0 },
          { type: 'blank', ru: 'Прочитав письмо, он ушёл.', before: '', after: ' pismo, otišao je.', answer: 'Pročitavši', options: ['Pročitavši', 'Pročitao', 'Pročitajući'] },
          { type: 'match', pairs: [
            { sr: 'pročitavši', ru: 'прочитав' },
            { sr: 'uzavši', ru: 'взяв' },
            { sr: 'napisavši', ru: 'написав' },
            { sr: 'stigavši', ru: 'приехав' },
          ] },
          { type: 'build', ru: 'Взяв деньги, она ушла.', sr: 'Uzavši novac, otišla je.', extra: ['uzeo', 'uzimajući'] },
          { type: 'transform', sr: 'Pročitao je pismo i otišao.', ru: 'Он прочитал письмо и ушёл.', instruction: 'Сделайте с деепричастием', options: ['Pročitavši pismo, otišao je.', 'Pročitajući pismo, otišao je.', 'Pročitao pismo, otišao je.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l9',
        titleRu: 'Причастие страдательное: -n',
        titleSr: 'Trpni prilog: -n',
        insight:
          'Страдательное причастие: -n-: napis-an (написан), pročit-an (прочитан), kuplj-en (куплен). С jesam образует пассив: knjiga je napisana (книга написана). Согласуется по роду: -an/-ana/-ano.',
        exercises: [
          { type: 'choice', prompt: '«Написан»', promptLang: 'ru', options: ['napisan', 'napisao', 'napisavši'], answer: 0 },
          { type: 'blank', ru: 'Книга написана.', before: 'Knjiga je ', after: '.', answer: 'napisana', options: ['napisan', 'napisana', 'napisano'] },
          { type: 'choice', prompt: 'Pismo je poslato', promptLang: 'sr', options: ['Письмо отправлено', 'Письмо отправлен', 'Письмо отправлена', 'Письмо отправил'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'napisan', ru: 'написан (м.)' },
            { sr: 'napisana', ru: 'написана (ж.)' },
            { sr: 'napisano', ru: 'написано (ср.)' },
            { sr: 'kupljeno', ru: 'куплено (ср.)' },
          ] },
          { type: 'build', ru: 'Дом куплен.', sr: 'Kuća je kupljena.', extra: ['kupljen', 'kupljeno'] },
          { type: 'transform', sr: 'On je napisao knjigu.', ru: 'Он написал книгу.', instruction: 'Сделайте пассив', options: ['Knjiga je napisana.', 'Knjiga je napisao.', 'Knjiga je napisao on.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l10',
        titleRu: 'Причастие страдательное: -t',
        titleSr: 'Trpni prilog: -t',
        insight:
          'Страдательные причастия образуются с -n/-en (otvoren, napisan) или -t (poslat, uzet). Форма -t характерна для отдельных глаголов, её нужно запоминать: poslati → poslat, uzeti → uzet.',
        exercises: [
          { type: 'choice', prompt: '«Отправлен»', promptLang: 'ru', options: ['poslat', 'poslan', 'poslao'], answer: 0 },
          { type: 'choice', prompt: '«Взят»', promptLang: 'ru', options: ['uzet', 'uzan', 'uzeo'], answer: 0 },
          { type: 'blank', ru: 'Письмо отправлено.', before: 'Pismo je ', after: '.', answer: 'poslato', options: ['poslat', 'poslata', 'poslato'] },
          { type: 'match', pairs: [
            { sr: 'poslat', ru: 'отправлен (м.)' },
            { sr: 'uzet', ru: 'взят (м.)' },
            { sr: 'otvoren', ru: 'открыт (м.)' },
            { sr: 'zatvoren', ru: 'закрыт (м.)' },
          ] },
          { type: 'build', ru: 'Дверь открыта.', sr: 'Vrata su otvorena.', extra: ['otvoren', 'zatvoren'] },
          { type: 'minimal-pair', ru: 'Взят', options: ['uzet', 'uzet i'], answer: 0 },
        ],
      },
      {
        id: 's4u1l11',
        titleRu: 'Пассив: knjiga je napisana',
        titleSr: 'Pasiv',
        insight:
          'Полный пассив: subjekat + jesam + причастие: Knjiga je napisana (книга написана). В пассиве причастие согласуется с подлежащим (knjiga → napisana), а не с деятелем. Деятель — инструментал: napisana od strane pisca.',
        exercises: [
          { type: 'choice', prompt: 'Книга написана', promptLang: 'ru', options: ['Knjiga je napisana', 'Knjiga je napisao', 'Knjiga napisana je', 'Knjiga je napisao on'], answer: 0 },
          { type: 'blank', ru: 'Дом построен.', before: 'Kuća je ', after: '.', answer: 'izgrađena', options: ['izgrađen', 'izgrađena', 'izgrađeno'] },
          { type: 'choice', prompt: 'Vrata su zatvorena', promptLang: 'sr', options: ['Дверь закрыта', 'Дверь закрыта (мн.)', 'Я закрыл дверь', 'Дверь закрывает'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'knjiga je napisana', ru: 'книга написана' },
            { sr: 'kuća je izgrađena', ru: 'дом построен' },
            { sr: 'pismo je poslato', ru: 'письмо отправлено' },
            { sr: 'vrata su zatvorena', ru: 'дверь закрыта' },
          ] },
          { type: 'transform', sr: 'Pisci su napisali knjigu.', ru: 'Писатели написали книгу.', instruction: 'Сделайте пассив', options: ['Knjiga je napisana.', 'Knjiga je napisali.', 'Knjiga su napisana.'], answer: 0 },
          { type: 'build', ru: 'Письмо написано.', sr: 'Pismo je napisano.', extra: ['napisan', 'napisana'] },
        ],
      },
      {
        id: 's4u1l12',
        titleRu: 'Пассив: деятель через «od strane»',
        titleSr: 'Pasiv: od strane',
        insight:
          'Кто сделал? — «od strane + genitiv»: knjiga je napisana od strane pisca (книга написана писателем). Разговорный вариант — просто instrumental: napisana piscem. Но «od strane» — литературная норма.',
        exercises: [
          { type: 'choice', prompt: 'Книга написана писателем', promptLang: 'ru', options: ['Knjiga je napisana od strane pisca', 'Knjiga je napisana pisac', 'Knjiga je napisana od pisac'], answer: 0 },
          { type: 'blank', ru: 'Письмо отправлено Анной.', before: 'Pismo je poslato od strane ', after: '.', answer: 'Ane', options: ['Ana', 'Ane', 'Anu'] },
          { type: 'choice', prompt: 'od strane pisca', promptLang: 'sr', options: ['писателем', 'писатель', 'писателю', 'писателя'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'od strane pisca', ru: 'писателем' },
            { sr: 'od strane Ane', ru: 'Анной' },
            { sr: 'od strane naroda', ru: 'народом' },
            { sr: 'od strane', ru: 'со стороны / -ом' },
          ] },
          { type: 'build', ru: 'Дом построен мастером.', sr: 'Kuća je izgrađena od strane majstora.', extra: ['majstor', 'majstoru'] },
          { type: 'transform', sr: 'Knjiga je napisana.', ru: 'Книга написана.', instruction: 'Добавьте «писателем»', options: ['Knjiga je napisana od strane pisca.', 'Knjiga je napisana pisac.', 'Knjiga je napisana od pisac.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l13',
        titleRu: 'Относительные придаточные: koji',
        titleSr: 'Odnosne rečenice: koji',
        insight:
          'Русские причастия («читающий», «говорящий») по-сербски обычно передаются придаточным с koji: muškarac koji čita knjigu — мужчина, который читает книгу. Форма koji согласуется с определяемым словом: devojka koja govori, ljudi koji rade.',
        exercises: [
          { type: 'choice', prompt: '«Мужчина, который читает»', promptLang: 'ru', options: ['muškarac koji čita', 'muškarac koji čitajući', 'muškarac čitajući'], answer: 0 },
          { type: 'choice', prompt: '«Девушка, которая говорит»', promptLang: 'ru', options: ['devojka koja govori', 'devojka koji govori', 'devojka koje govori'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'muškarac koji čita', ru: 'мужчина, который читает' },
            { sr: 'devojka koja govori', ru: 'девушка, которая говорит' },
            { sr: 'ljudi koji rade', ru: 'люди, которые работают' },
            { sr: 'knjiga koja se čita', ru: 'книга, которая читается' },
          ] },
          { type: 'blank', ru: 'Мужчина, который читает книгу.', before: 'Muškarac ', after: ' čita knjigu.', answer: 'koji', options: ['koji', 'koja', 'koje'] },
          { type: 'choice', prompt: 'Devojka koja govori srpski', promptLang: 'sr', options: ['Девушка, которая говорит по-сербски', 'Девушка говорила по-сербски', 'Девушка будет говорить'], answer: 0 },
        ],
      },
      {
        id: 's4u1l14',
        titleRu: 'Относительные придаточные: прошедшее время',
        titleSr: 'Odnosne rečenice: prošlost',
        insight:
          '«Прочитавший книгу человек» — čovek koji je pročitao knjigu. В сербском придаточное с koji + перфект заменяет русское причастие прошедшего времени; краткое причастие pročitan — страдательное («прочитанный»).',
        exercises: [
          { type: 'choice', prompt: '«Человек, который прочитал книгу»', promptLang: 'ru', options: ['čovek koji je pročitao knjigu', 'čovek pročitavši knjigu', 'čovek koji je pročitan'], answer: 0 },
          { type: 'choice', prompt: '«Письмо, которое он написал»', promptLang: 'ru', options: ['pismo koje je napisao', 'pismo koji je napisao', 'pismo koje je napisan'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čovek koji je pročitao knjigu', ru: 'человек, прочитавший книгу' },
            { sr: 'pismo koje je napisao', ru: 'письмо, которое он написал' },
            { sr: 'knjiga koja je napisana', ru: 'написанная книга' },
            { sr: 'ljudi koji su došli', ru: 'люди, которые пришли' },
          ] },
          { type: 'choice', prompt: 'Čovek koji je pročitao knjigu', promptLang: 'sr', options: ['Человек, прочитавший книгу', 'Человек читает книгу', 'Человек прочитан книгой', 'Человек будет читать'], answer: 0 },
          { type: 'build', ru: 'Человек, который написал письмо.', sr: 'Čovek koji je napisao pismo.', extra: ['napisao', 'napisan'] },
        ],
      },
      {
        id: 's4u1l15',
        titleRu: 'Причастия: практика',
        titleSr: 'Prilozi: vežba',
        insight:
          'Формы на -ći и -vši — деепричастия (adverbial): čitajući — «читая», pročitavši — «прочитав». Они не изменяются и обозначают действие, одновременное или предшествующее главному. Русские причастия («читающий», «прочитавший») передаются придаточным с koji.',
        exercises: [
          { type: 'choice', prompt: '«Читая» и «прочитав»', promptLang: 'ru', options: ['čitajući / pročitavši', 'pročitavši / čitajući', 'čitao / čitan'], answer: 0 },
          { type: 'blank', ru: 'Учась, я читаю.', before: '', after: ', čitam.', answer: 'Učeći', options: ['Učeći', 'Učio', 'Učen'] },
          { type: 'choice', prompt: 'Pročitavši pismo, otišao je', promptLang: 'sr', options: ['Прочитав письмо, он ушёл', 'Читая письмо, он ушёл', 'Прочитанное письмо ушло', 'Он ушёл читать'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čitajući', ru: 'читая' },
            { sr: 'pročitavši', ru: 'прочитав' },
            { sr: 'učeći', ru: 'учась' },
            { sr: 'došavši', ru: 'придя' },
          ] },
          { type: 'build', ru: 'Взяв книгу, она ушла.', sr: 'Uzavši knjigu, otišla je.', extra: ['uzeo', 'uzeta'] },
          { type: 'minimal-pair', ru: 'Прочитав', options: ['pročitavši', 'pročitao'], answer: 0 },
        ],
      },
      {
        id: 's4u1l16',
        titleRu: 'Kondicional прошедший: bio bih',
        titleSr: 'Kondicional II',
        insight:
          'Kondicional II — для прошлого: bio bih čitao (я бы читал [вчера]): «Da sam znao, bio bih došao» (если бы я знал, я бы пришёл). Формула: bio + bi + причастие.',
        exercises: [
          { type: 'choice', prompt: '«Я бы пришёл (вчера)»', promptLang: 'ru', options: ['Bio bih došao', 'Ja bih došao', 'Ja sam došao', 'Ja ću doći'], answer: 0 },
          { type: 'blank', ru: 'Если бы я знал, я бы пришёл.', before: 'Da sam znao, bio ', after: ' došao.', answer: 'bih', options: ['bih', 'bi', 'bismo'] },
          { type: 'choice', prompt: 'Bila bih došla', promptLang: 'sr', options: ['Я бы пришла (жен.)', 'Я пришла', 'Я бы пришёл (муж.)', 'Я приду'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bio bih došao', ru: 'я бы пришёл (муж.)' },
            { sr: 'bila bih došla', ru: 'я бы пришла (жен.)' },
            { sr: 'bio bi radio', ru: 'он бы работал' },
            { sr: 'bili bismo išli', ru: 'мы бы пошли' },
          ] },
          { type: 'build', ru: 'Я бы работал вчера.', sr: 'Bio bih radio juče.', extra: ['bih', 'sam'] },
          { type: 'transform', sr: 'Da sam znao, došao bih.', ru: 'Если бы я знал, я бы пришёл.', instruction: 'Сделайте «я бы пришла» (жен.)', options: ['Da sam znala, bila bih došla.', 'Da sam znao, bio bih došla.', 'Da sam znala, bila sam došla.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l17',
        titleRu: '«Da sam znao»: условие прошлого',
        titleSr: 'Da + perfekt',
        insight:
          'Нереальное условие в прошлом: «Da + perfekt, kondicional II»: Da sam učio, naučio bih (если бы я учился — выучил бы). «Da» заменяет «ako bi» в литературном стиле.',
        exercises: [
          { type: 'choice', prompt: 'Если бы я учился, выучил бы', promptLang: 'ru', options: ['Da sam učio, naučio bih', 'Ako učim, naučiću', 'Da sam učio, naučio sam'], answer: 0 },
          { type: 'blank', ru: 'Если бы я знал, я бы пришёл.', before: 'Da sam znao, ', after: ' bih došao.', answer: 'bio', options: ['bio', 'bih', 'sam'] },
          { type: 'choice', prompt: 'Da sam znao, bio bih došao', promptLang: 'sr', options: ['Если бы я знал, я бы пришёл', 'Если я знаю, я приду', 'Я знал и пришёл', 'Я не знал, поэтому не пришёл'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'Da sam učio, naučio bih.', ru: 'Если бы учился — выучил бы.' },
            { sr: 'Da sam znao, došao bih.', ru: 'Если бы знал — пришёл бы.' },
            { sr: 'Da je radila, bila bi srećna.', ru: 'Если бы работала — была бы счастлива.' },
            { sr: 'da', ru: 'если бы (лит.)' },
          ] },
          { type: 'build', ru: 'Если бы я работал, был бы богат.', sr: 'Da sam radio, bio bih bogat.', extra: ['bih', 'bio'] },
          { type: 'transform', sr: 'Ako bi učio, naučio bi.', ru: 'Если бы учился — выучил бы.', instruction: 'Сделайте литературную форму с «da»', options: ['Da sam učio, naučio bih.', 'Da učiš, naučićeš.', 'Da sam učio, naučio sam.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l18',
        titleRu: 'Пожелания: da + prezent',
        titleSr: 'Želje: da + prezent',
        insight:
          'Пожелание: neka + презент или da + презент: Neka dođe! (пусть придёт!), Da živiš dugo! (да живёшь долго — тост!). Формула «да + презент» знакома: это и есть будущее и желание.',
        exercises: [
          { type: 'choice', prompt: '«Пусть придёт!»', promptLang: 'ru', options: ['Neka dođe!', 'Neka dolazi!', 'Neka došao!', 'Dođi!'], answer: 0 },
          { type: 'choice', prompt: '«Да здравствует!» (тост)', promptLang: 'ru', options: ['Da živi!', 'Neka živi!', 'Živi!', 'Da živeo!'], answer: 0 },
          { type: 'blank', ru: 'Пусть работает.', before: '', after: ' radi.', answer: 'Neka', options: ['Neka', 'Nemoj', 'Ne'] },
          { type: 'match', pairs: [
            { sr: 'neka dođe!', ru: 'пусть придёт!' },
            { sr: 'neka radi!', ru: 'пусть работает!' },
            { sr: 'da živiš dugo!', ru: 'да живёшь долго! (тост)' },
            { sr: 'neka uči!', ru: 'пусть учится!' },
          ] },
          { type: 'build', ru: 'Пусть читает.', sr: 'Neka čita.', extra: ['neka', 'čitao'] },
          { type: 'transform', sr: 'Dođi!', ru: 'Приди!', instruction: 'Сделайте «пусть придёт»', options: ['Neka dođe!', 'Neka dolazi!', 'Dođe!'], answer: 0 },
        ],
      },
      {
        id: 's4u1l19',
        titleRu: 'Модальность: treba da',
        titleSr: 'Treba da',
        insight:
          'Безличное «надо»: treba da + презент: Treba da učiš (тебе надо учиться). Отрицание: ne treba da (не надо). «Trebalo bi da» — мягче: «стоило бы».',
        exercises: [
          { type: 'choice', prompt: 'Тебе надо учиться', promptLang: 'ru', options: ['Treba da učiš', 'Trebaš da učiš', 'Treba učiti', 'Moraš da učiš'], answer: 0 },
          { type: 'blank', ru: 'Мне надо работать.', before: 'Treba ', after: ' da radim.', answer: 'mi', options: ['mi', 'ti', 'se'] },
          { type: 'choice', prompt: 'Ne treba da ideš', promptLang: 'sr', options: ['Не надо идти', 'Надо идти', 'Ты не идёшь', 'Я не пойду'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'treba da učiš', ru: 'надо учиться' },
            { sr: 'ne treba da ideš', ru: 'не надо идти' },
            { sr: 'treba mi novac', ru: 'мне нужны деньги' },
            { sr: 'trebalo bi da', ru: 'стоило бы' },
          ] },
          { type: 'build', ru: 'Тебе надо читать.', sr: 'Treba da čitaš.', extra: ['treba', 'čitaj'] },
          { type: 'minimal-pair', ru: 'Не надо', options: ['ne treba', 'treba ne'], answer: 0 },
        ],
      },
      {
        id: 's4u1l20',
        titleRu: 'Модальность: može da se',
        titleSr: 'Može da se',
        insight:
          'Возможность безлично: može da se + глагол: Može da se vidi (можно увидеть), Može da se kaže (можно сказать). «Se» превращает актив в безличное: «видится».',
        exercises: [
          { type: 'choice', prompt: 'Можно увидеть', promptLang: 'ru', options: ['Može da se vidi', 'Može da vidi', 'Može se vidi', 'Vidi se može'], answer: 0 },
          { type: 'blank', ru: 'Можно сказать.', before: 'Može da se ', after: '.', answer: 'kaže', options: ['kaže', 'kažeš', 'kazao'] },
          { type: 'choice', prompt: 'Može da se uči', promptLang: 'sr', options: ['Можно учиться', 'Я учусь', 'Учить можно', 'Нельзя учиться'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'može da se vidi', ru: 'можно увидеть' },
            { sr: 'može da se kaže', ru: 'можно сказать' },
            { sr: 'ne može da se', ru: 'нельзя' },
            { sr: 'može da se čita', ru: 'можно читать' },
          ] },
          { type: 'build', ru: 'Можно читать.', sr: 'Može da se čita.', extra: ['se', 'čitao'] },
          { type: 'transform', sr: 'Može da se vidi.', ru: 'Можно увидеть.', instruction: 'Сделайте отрицание', options: ['Ne može da se vidi.', 'Može da se ne vidi.', 'Ne može se vidi.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l21',
        titleRu: 'Модальность: mora da se',
        titleSr: 'Mora da se',
        insight:
          'Безличная необходимость: mora da se + глагол: Mora da se uči (надо учиться), Mora da se radi (надо работать). Отрицание: ne mora da se (не обязательно).',
        exercises: [
          { type: 'choice', prompt: 'Надо учиться', promptLang: 'ru', options: ['Mora da se uči', 'Mora da uči', 'Mora se uči', 'Uči se mora'], answer: 0 },
          { type: 'blank', ru: 'Надо работать.', before: 'Mora da se ', after: '.', answer: 'radi', options: ['radi', 'raditi', 'radio'] },
          { type: 'choice', prompt: 'Ne mora da se ide', promptLang: 'sr', options: ['Не обязательно идти', 'Надо идти', 'Нельзя идти', 'Я не иду'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mora da se uči', ru: 'надо учиться' },
            { sr: 'mora da se radi', ru: 'надо работать' },
            { sr: 'ne mora da se', ru: 'не обязательно' },
            { sr: 'mora da se čita', ru: 'надо читать' },
          ] },
          { type: 'build', ru: 'Надо читать.', sr: 'Mora da se čita.', extra: ['se', 'čitao'] },
          { type: 'transform', sr: 'Mora da se uči.', ru: 'Надо учиться.', instruction: 'Сделайте «не обязательно»', options: ['Ne mora da se uči.', 'Mora da se ne uči.', 'Ne mora se uči.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l22',
        titleRu: '«Svideti se»: нравиться',
        titleSr: 'Svideti se',
        insight:
          '«Нравиться» наоборот: Sviđa mi se knjiga (книга мне нравится) — буквально «книга себе нравится мне». Подлежащее — то, что нравится; «mi/ti/mu/joj» — кому. Как русское «книга нравится мне».',
        exercises: [
          { type: 'choice', prompt: 'Мне нравится книга', promptLang: 'ru', options: ['Sviđa mi se knjiga', 'Sviđam se knjigu', 'Knjiga mi sviđa', 'Sviđa knjiga meni'], answer: 0 },
          { type: 'blank', ru: 'Мне нравится фильм.', before: 'Sviđa ', after: ' se film.', answer: 'mi', options: ['mi', 'ti', 'se'] },
          { type: 'choice', prompt: 'Sviđa ti se grad?', promptLang: 'sr', options: ['Тебе нравится город?', 'Ты нравишься городу?', 'Город нравится?', 'Мне нравится город?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sviđa mi se', ru: 'мне нравится' },
            { sr: 'sviđa ti se', ru: 'тебе нравится' },
            { sr: 'sviđa mu se', ru: 'ему нравится' },
            { sr: 'sviđa joj se', ru: 'ей нравится' },
          ] },
          { type: 'build', ru: 'Мне нравится город.', sr: 'Sviđa mi se grad.', extra: ['mi', 'se'] },
          { type: 'transform', sr: 'Sviđa mi se knjiga.', ru: 'Мне нравится книга.', instruction: 'Сделайте вопрос', options: ['Da li ti se sviđa knjiga?', 'Da li knjiga ti sviđa?', 'Sviđa li ti knjiga?'], answer: 0 },
        ],
      },
      {
        id: 's4u1l23',
        titleRu: '«Bojati se»: бояться',
        titleSr: 'Bojati se',
        insight:
          '«Бояться»: bojim se + genitiva: Bojim se vuka (я боюсь волка), bojiš se mraka (ты боишься темноты). Генитив после «бояться» — как в русском «боюсь волка».',
        exercises: [
          { type: 'choice', prompt: 'Я боюсь волка', promptLang: 'ru', options: ['Bojim se vuka', 'Bojim se vuk', 'Bojim se vuku', 'Bojim vuka'], answer: 0 },
          { type: 'blank', ru: 'Я боюсь темноты.', before: 'Bojim se ', after: '.', answer: 'mraka', options: ['mrak', 'mraka', 'mraku'] },
          { type: 'choice', prompt: 'Bojiš se pasa?', promptLang: 'sr', options: ['Ты боишься собаки?', 'Ты боишься собаку?', 'Ты видишь собаку?', 'Собака тебя боится?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bojim se', ru: 'я боюсь' },
            { sr: 'bojiš se', ru: 'ты боишься' },
            { sr: 'boji se', ru: 'он/она боится' },
            { sr: 'bojim se vuka', ru: 'я боюсь волка' },
          ] },
          { type: 'build', ru: 'Я боюсь собаки.', sr: 'Bojim se psa.', extra: ['se', 'vuka'] },
          { type: 'transform', sr: 'Bojim se.', ru: 'Я боюсь.', instruction: 'Добавьте «волка»', options: ['Bojim se vuka.', 'Bojim se vuk.', 'Bojim vuka se.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l24',
        titleRu: '«Sastati se»: встречаться',
        titleSr: 'Sastati se',
        insight:
          'Взаимность через se: sastati se — встретиться, videti se — увидеться, dopisivati se — переписываться. Форма zvati se значит «называться» (Zovem se Marko), а не «звонить друг другу»; «созвониться» — čuti se (Čujemo se sutra).',
        exercises: [
          { type: 'choice', prompt: 'Мы встретимся', promptLang: 'ru', options: ['Sastaćemo se', 'Sastaćemo', 'Mi se sastati', 'Sastajemo se mi'], answer: 0 },
          { type: 'blank', ru: 'Мы увидимся.', before: 'Mi se ', after: '.', answer: 'vidimo', options: ['vidimo', 'vidimo se', 'videti'] },
          { type: 'choice', prompt: 'Sastali smo se u gradu', promptLang: 'sr', options: ['Мы встретились в городе', 'Мы встретились с городом', 'Я встретил город', 'Город встретил нас'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sastati se', ru: 'встретиться' },
            { sr: 'videti se', ru: 'увидеться' },
            { sr: 'mi se vidimo', ru: 'мы увидимся' },
            { sr: 'sastaćemo se', ru: 'мы встретимся' },
          ] },
          { type: 'build', ru: 'Мы встретились.', sr: 'Sastali smo se.', extra: ['sastali', 'se'] },
          { type: 'transform', sr: 'Vidimo se sutra.', ru: 'Увидимся завтра.', instruction: 'Сделайте «встретимся завтра»', options: ['Sastaćemo se sutra.', 'Sastali smo se sutra.', 'Sastajemo se sutra.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l25',
        titleRu: '«Se» как пассив: kuća se gradi',
        titleSr: 'Se kao pasiv',
        insight:
          '«Se» заменяет пассив: Kuća se gradi (дом строится), Knjiga se čita (книгу читают/книга читается). Это самый частый пассив в речи — проще, чем «je izgrađena».',
        exercises: [
          { type: 'choice', prompt: 'Дом строится', promptLang: 'ru', options: ['Kuća se gradi', 'Kuća je građena', 'Kuća gradi se', 'Kuća se je gradi'], answer: 0 },
          { type: 'blank', ru: 'Книгу читают.', before: 'Knjiga se ', after: '.', answer: 'čita', options: ['čita', 'čitao', 'čitana'] },
          { type: 'choice', prompt: 'Ovde se prodaje hleb', promptLang: 'sr', options: ['Здесь продают хлеб', 'Здесь хлеб продан', 'Я продаю хлеб здесь', 'Хлеб продаётся мной'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kuća se gradi', ru: 'дом строится' },
            { sr: 'knjiga se čita', ru: 'книгу читают' },
            { sr: 'prodaje se', ru: 'продаётся' },
            { sr: 'radi se', ru: 'работают' },
          ] },
          { type: 'build', ru: 'Здесь продают хлеб.', sr: 'Ovde se prodaje hleb.', extra: ['se', 'kupljen'] },
          { type: 'transform', sr: 'Ljudi grade kuću.', ru: 'Люди строят дом.', instruction: 'Сделайте «дом строится»', options: ['Kuća se gradi.', 'Kuća je građena.', 'Kuća gradi se.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l26',
        titleRu: 'Se-глаголы: обзор',
        titleSr: 'Povratni glagoli: pregled',
        insight:
          'Три роли «se»: возвратная (bojim se — боюсь самого себя), взаимная (vidimo se — видимся), пассивная (kuća se gradi — дом строится). Одна частица — три функции, контекст решает.',
        exercises: [
          { type: 'choice', prompt: '«Kuća se gradi» — какая роль «se»?', promptLang: 'ru', options: ['пассивная', 'возвратная', 'взаимная'], answer: 0 },
          { type: 'choice', prompt: '«Vidimo se» — какая роль «se»?', promptLang: 'ru', options: ['взаимная', 'возвратная', 'пассивная'], answer: 0 },
          { type: 'choice', prompt: '«Bojim se» — какая роль «se»?', promptLang: 'ru', options: ['возвратная', 'взаимная', 'пассивная'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bojim se', ru: 'возвратная (боюсь)' },
            { sr: 'vidimo se', ru: 'взаимная (видимся)' },
            { sr: 'kuća se gradi', ru: 'пассивная (строится)' },
            { sr: 'zovem se', ru: 'возвратная (называюсь)' },
          ] },
          { type: 'choice', prompt: '«Zovem se Ana» — «se» это…', promptLang: 'ru', options: ['возвратная частица', 'пассив', 'взаимность'], answer: 0 },
          { type: 'build', ru: 'Дом строится.', sr: 'Kuća se gradi.', extra: ['se', 'izgrađena'] },
        ],
      },
      {
        id: 's4u1l27',
        titleRu: 'Предлоги времени: pre, posle',
        titleSr: 'Predlozi vremena',
        insight:
          'Время с предлогами: pre + genitiv (pre ručka — до обеда), posle + genitiv (posle ručka — после обеда), u + akuzativ (u pet sati — в пять часов). «Pre» и «posle» — всегда генитив.',
        exercises: [
          { type: 'choice', prompt: 'До обеда', promptLang: 'ru', options: ['pre ručka', 'posle ručka', 'u ručak', 'pre ručak'], answer: 0 },
          { type: 'choice', prompt: 'После обеда', promptLang: 'ru', options: ['posle ručka', 'pre ručka', 'u ručak', 'posle ručak'], answer: 0 },
          { type: 'blank', ru: 'В пять часов.', before: '', after: ' pet sati.', answer: 'U', options: ['U', 'Pre', 'Posle'] },
          { type: 'match', pairs: [
            { sr: 'pre ručka', ru: 'до обеда' },
            { sr: 'posle ručka', ru: 'после обеда' },
            { sr: 'u pet sati', ru: 'в пять часов' },
            { sr: 'pre škole', ru: 'до школы' },
          ] },
          { type: 'build', ru: 'До школы я читаю.', sr: 'Pre škole čitam.', extra: ['pre', 'posle'] },
          { type: 'minimal-pair', ru: 'После работы', options: ['posle posla', 'pre posla'], answer: 0 },
        ],
      },
      {
        id: 's4u1l28',
        titleRu: 'Предлоги времени: od...do, za',
        titleSr: 'Od...do, za',
        insight:
          'Интервал: od...do + genitiv: od ponedeljka do petka (с понедельника по пятницу). «Za» + аккузатив — срок: za sat vremena (через час), za godinu dana (через год).',
        exercises: [
          { type: 'choice', prompt: 'С понедельника по пятницу', promptLang: 'ru', options: ['od ponedeljka do petka', 'od ponedeljak do petak', 'u ponedeljak do petka'], answer: 0 },
          { type: 'blank', ru: 'Через час.', before: '', after: ' sat vremena.', answer: 'Za', options: ['Za', 'Od', 'Do'] },
          { type: 'choice', prompt: 'Od jula do avgusta', promptLang: 'sr', options: ['С июля по август', 'В июле и августе', 'До июля и после августа', 'С августа по июль'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'od...do', ru: 'с...по' },
            { sr: 'za sat vremena', ru: 'через час' },
            { sr: 'za godinu dana', ru: 'через год' },
            { sr: 'od ponedeljka', ru: 'с понедельника' },
          ] },
          { type: 'build', ru: 'Через год я буду знать сербский.', sr: 'Za godinu dana ću znati srpski.', extra: ['za', 'od'] },
          { type: 'transform', sr: 'Radim od ponedeljka.', ru: 'Я работаю с понедельника.', instruction: 'Добавьте «по пятницу»', options: ['Radim od ponedeljka do petka.', 'Radim od ponedeljka do petak.', 'Radim od ponedeljak do petka.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l29',
        titleRu: 'Связки: i, a, ali, jer',
        titleSr: 'Veznici',
        insight:
          'Четыре связки: i (и), a (а — контраст), ali (но), jer (потому что). «A» мягче «ali»: On čita, a ona piše (он читает, а она пишет). «Jer» — причина: Jer volim srpski (потому что люблю сербский).',
        exercises: [
          { type: 'choice', prompt: '«А» (мягкий контраст)', promptLang: 'ru', options: ['a', 'i', 'ali', 'jer'], answer: 0 },
          { type: 'choice', prompt: '«Но»', promptLang: 'ru', options: ['ali', 'a', 'i', 'jer'], answer: 0 },
          { type: 'blank', ru: 'Он читает, а она пишет.', before: 'On čita, ', after: ' ona piše.', answer: 'a', options: ['a', 'i', 'ali'] },
          { type: 'match', pairs: [
            { sr: 'i', ru: 'и' },
            { sr: 'a', ru: 'а' },
            { sr: 'ali', ru: 'но' },
            { sr: 'jer', ru: 'потому что' },
          ] },
          { type: 'build', ru: 'Я учу сербский, потому что люблю его.', sr: 'Učim srpski jer ga volim.', extra: ['ali', 'i'] },
          { type: 'transform', sr: 'On čita i ona čita.', ru: 'Он читает и она читает.', instruction: 'Замените «и» на контраст «а»', options: ['On čita, a ona piše.', 'On čita, ali ona piše.', 'On čita i ona piše.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l30',
        titleRu: 'Придаточные: da, što, kako',
        titleSr: 'Zavisne rečenice',
        insight:
          'Придаточные через «da»: Kažem da učim (я говорю, что учусь), Mislim da je dobar (думаю, что он хороший). «Što» — «то, что»: Ono što čitam (то, что я читаю). «Kako» — «как».',
        exercises: [
          { type: 'choice', prompt: 'Я говорю, что учусь', promptLang: 'ru', options: ['Kažem da učim', 'Kažem što učim', 'Kažem kako učim'], answer: 0 },
          { type: 'blank', ru: 'Думаю, что он хороший.', before: 'Mislim ', after: ' je dobar.', answer: 'da', options: ['da', 'što', 'kako'] },
          { type: 'choice', prompt: 'Ono što čitam', promptLang: 'sr', options: ['То, что я читаю', 'Что я читаю?', 'Как я читаю', 'Почему я читаю'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'da', ru: 'что (союз)' },
            { sr: 'što', ru: 'то, что' },
            { sr: 'kako', ru: 'как' },
            { sr: 'Kažem da učim.', ru: 'Я говорю, что учусь.' },
          ] },
          { type: 'build', ru: 'Я знаю, что ты учишься.', sr: 'Znam da učiš.', extra: ['da', 'što'] },
          { type: 'transform', sr: 'Učim srpski.', ru: 'Я учу сербский.', instruction: 'Сделайте «я говорю, что учу сербский»', options: ['Kažem da učim srpski.', 'Kažem što učim srpski.', 'Učim srpski kažem.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's4u2',
    titleRu: 'Предлоги и связи',
    titleSr: 'Predlozi i veze',
    icon: 'Boxes',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Предлоги места: kod, kroz, kraj',
        paragraphs: [
          'kod + genitiv: kod kuće (у дома), kod doktora (у врача).',
          'kroz + akuzativ: kroz park (через парк). kraj/pored + genitiv (рядом): kraj reke. uz + akuzativ (вдоль): uz reku.',
        ],
        examples: [
          { sr: 'kod kuće', ru: 'у дома' },
          { sr: 'kroz park', ru: 'через парк' },
          { sr: 'kraj reke', ru: 'у реки' },
          { sr: 'uz reku', ru: 'вдоль реки' },
        ],
      },
      {
        heading: 'Предлоги направления: ka, prema, do',
        paragraphs: [
          'ka/prema + dativ: ka gradu (к городу), prema školi (в сторону школы).',
          'do + genitiv: do kuće (до дома).',
        ],
        examples: [
          { sr: 'Idem ka gradu.', ru: 'Я иду к городу.' },
          { sr: 'Idem prema školi.', ru: 'Я иду в сторону школы.' },
          { sr: 'Idem do kuće.', ru: 'Я иду до дома.' },
        ],
      },
      {
        heading: 'Связки: dok, čim, iako',
        paragraphs: [
          'dok — пока: Dok čitam, pijem čaj.',
          'čim — как только: Čim dođe, javim.',
          'iako — хотя: Iako je hladno, idem.',
        ],
        examples: [
          { sr: 'Dok čitam, pijem čaj.', ru: 'Пока читаю, пью чай.' },
          { sr: 'Čim dođe, javim.', ru: 'Как придёт, сообщу.' },
          { sr: 'Iako je hladno, idem.', ru: 'Хотя холодно, иду.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's4u1l31',
        titleRu: 'kod + genitiv: у кого, у чего',
        titleSr: 'Kod + genitiv',
        insight:
          '«Kod» + генитив: kod kuće (у дома), kod doktora (у врача), kod mene (у меня). Аналог русского «у»: kod mene ima knjiga — «у меня есть книга».',
        exercises: [
          { type: 'choice', prompt: 'У дома', promptLang: 'ru', options: ['kod kuće', 'kod kuća', 'kod kuću', 'u kući'], answer: 0 },
          { type: 'blank', ru: 'Я у врача.', before: 'Ja sam kod ', after: '.', answer: 'doktora', options: ['doktor', 'doktora', 'doktoru'] },
          { type: 'choice', prompt: 'Kod mene ima knjiga', promptLang: 'sr', options: ['У меня есть книга', 'Я иду к книге', 'Книга у меня дома', 'Я взял книгу'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kod kuće', ru: 'у дома' },
            { sr: 'kod doktora', ru: 'у врача' },
            { sr: 'kod mene', ru: 'у меня' },
            { sr: 'kod tebe', ru: 'у тебя' },
          ] },
          { type: 'build', ru: 'Я у мамы.', sr: 'Ja sam kod majke.', extra: ['majka', 'majci'] },
          { type: 'minimal-pair', ru: 'У меня', options: ['kod mene', 'kod meni'], answer: 0 },
        ],
      },
      {
        id: 's4u1l32',
        titleRu: 'kroz, kraj, pored, uz',
        titleSr: 'Kroz, kraj, pored, uz',
        insight:
          'Пространство: kroz + аккузатив (через): kroz park; kraj/pored + генитив (рядом): kraj reke; uz + аккузатив (вдоль): uz reku. Три предлога — три падежа, учим парами.',
        exercises: [
          { type: 'choice', prompt: 'Через парк', promptLang: 'ru', options: ['kroz park', 'kroz parka', 'kroz parku'], answer: 0 },
          { type: 'choice', prompt: 'У реки', promptLang: 'ru', options: ['kraj reke', 'kraj reku', 'kraj rek'], answer: 0 },
          { type: 'blank', ru: 'Вдоль реки.', before: '', after: ' reku.', answer: 'Uz', options: ['Uz', 'Kraj', 'Kroz'] },
          { type: 'match', pairs: [
            { sr: 'kroz park', ru: 'через парк' },
            { sr: 'kraj reke', ru: 'у реки' },
            { sr: 'pored škole', ru: 'рядом со школой' },
            { sr: 'uz reku', ru: 'вдоль реки' },
          ] },
          { type: 'build', ru: 'Я иду через парк.', sr: 'Idem kroz park.', extra: ['kraj', 'uz'] },
          { type: 'transform', sr: 'Idem kroz park.', ru: 'Я иду через парк.', instruction: 'Сделайте «я иду вдоль реки»', options: ['Idem uz reku.', 'Idem kroz reku.', 'Idem kraj reke.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l33',
        titleRu: 'ka, prema, do: направление',
        titleSr: 'Ka, prema, do',
        insight:
          'Направление: ka/prema + датив (к): ka gradu, prema školi; do + генитив (до): do kuće. «Ka» — книжное, «prema» — разговорное, «do» — предел пути.',
        exercises: [
          { type: 'choice', prompt: 'К городу', promptLang: 'ru', options: ['ka gradu', 'ka grad', 'ka grada'], answer: 0 },
          { type: 'choice', prompt: 'До дома', promptLang: 'ru', options: ['do kuće', 'do kuću', 'do kuća'], answer: 0 },
          { type: 'blank', ru: 'Я иду в сторону школы.', before: 'Idem prema ', after: '.', answer: 'školi', options: ['škola', 'školi', 'školu'] },
          { type: 'match', pairs: [
            { sr: 'ka gradu', ru: 'к городу' },
            { sr: 'prema školi', ru: 'в сторону школы' },
            { sr: 'do kuće', ru: 'до дома' },
            { sr: 'do stanice', ru: 'до станции' },
          ] },
          { type: 'build', ru: 'Я иду до дома.', sr: 'Idem do kuće.', extra: ['do', 'ka'] },
          { type: 'transform', sr: 'Idem ka gradu.', ru: 'Я иду к городу.', instruction: 'Сделайте «я иду до дома»', options: ['Idem do kuće.', 'Idem do kuću.', 'Idem ka kući.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l34',
        titleRu: 'Предлоги: сводная практика',
        titleSr: 'Predlozi: pregled',
        insight:
          'Собери карту: u/na (где/куда), iz/od/bez (генитив), kod (у), kroz (через), uz (вдоль), ka/prema (к, датив), do (до), pre/posle (до/после), za (для), sa/s (с). Каждый предлог — свой падеж.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'kod', ru: 'у (генитив)' },
            { sr: 'kroz', ru: 'через (аккузатив)' },
            { sr: 'uz', ru: 'вдоль (аккузатив)' },
            { sr: 'ka', ru: 'к (датив)' },
            { sr: 'do', ru: 'до (генитив)' },
          ] },
          { type: 'choice', prompt: 'Какой предлог требует датив?', promptLang: 'ru', options: ['ka/prema', 'kod', 'kroz', 'uz'], answer: 0 },
          { type: 'choice', prompt: 'Какой предлог требует аккузатив?', promptLang: 'ru', options: ['kroz/uz', 'kod', 'ka', 'do'], answer: 0 },
          { type: 'blank', ru: 'Я иду к врачу.', before: 'Idem ', after: ' doktoru.', answer: 'ka', options: ['ka', 'kod', 'do'] },
          { type: 'build', ru: 'Я иду через мост.', sr: 'Idem kroz most.', extra: ['kraj', 'uz'] },
        ],
      },
      {
        id: 's4u1l35',
        titleRu: 'Сравнение: bolji, veći, manji',
        titleSr: 'Komparativ',
        insight:
          'Сравнительная степень: dobar → bolji (лучше), veliki → veći (больше), mali → manji (меньше), loš → gori (хуже). Неправильные — как в русском «хороший → лучше».',
        exercises: [
          { type: 'choice', prompt: '«Лучше»', promptLang: 'ru', options: ['bolji', 'dobriji', 'najbolji'], answer: 0 },
          { type: 'choice', prompt: '«Больше»', promptLang: 'ru', options: ['veći', 'veliki', 'najveći'], answer: 0 },
          { type: 'blank', ru: 'Эта книга лучше.', before: 'Ova knjiga je ', after: '.', answer: 'bolja', options: ['bolja', 'bolji', 'najbolja'] },
          { type: 'match', pairs: [
            { sr: 'bolji', ru: 'лучше' },
            { sr: 'veći', ru: 'больше' },
            { sr: 'manji', ru: 'меньше' },
            { sr: 'najbolji', ru: 'лучший' },
          ] },
          { type: 'build', ru: 'Этот город больше.', sr: 'Ovaj grad je veći.', extra: ['veći', 'manji'] },
          { type: 'minimal-pair', ru: 'Хуже', options: ['gori', 'bolji'], answer: 0 },
        ],
      },
      {
        id: 's4u1l36',
        titleRu: 'Сравнение: nego, od',
        titleSr: 'Komparativ: nego, od',
        insight:
          'Сравнение с существительным или местоимением: «od» + генитив — стандарт: bolji od tebe (лучше тебя), veći od kuće (больше дома). «Nego» (чем) вводит целое придаточное или параллельную форму: bolji nego što sam mislio.',
        exercises: [
          { type: 'choice', prompt: 'Лучше тебя', promptLang: 'ru', options: ['bolji od tebe', 'bolji nego tebe', 'bolji od ti'], answer: 0 },
          { type: 'choice', prompt: 'Больше дома', promptLang: 'ru', options: ['veći od kuće', 'veći nego kuće', 'veći od kuća'], answer: 0 },
          { type: 'blank', ru: 'Он выше меня.', before: 'On je viši ', after: ' mene.', answer: 'od', options: ['od', 'nego', 'kao'] },
          { type: 'match', pairs: [
            { sr: 'od + gen.', ru: 'чем (с род. п.)' },
            { sr: 'bolji od tebe', ru: 'лучше тебя' },
            { sr: 'veći od kuće', ru: 'больше дома' },
            { sr: 'nego', ru: 'чем (перед придаточным)' },
          ] },
          { type: 'build', ru: 'Сербский легче русского.', sr: 'Srpski je lakši od ruskog.', extra: ['nego', 'od'] },
          { type: 'transform', sr: 'On je visok.', ru: 'Он высокий.', instruction: 'Сделайте «он выше меня»', options: ['On je viši od mene.', 'On je visok od mene.', 'On je viši od ja.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l37',
        titleRu: 'Превосходство: najbolji',
        titleSr: 'Superlativ',
        insight:
          'Превосходная степень: naj- + сравнительная: najbolji (лучший), najveći (самый большой), najlepši (красивейший). «Naj-» — как русское «самый/-ейший».',
        exercises: [
          { type: 'choice', prompt: '«Лучший»', promptLang: 'ru', options: ['najbolji', 'bolji', 'najdobar'], answer: 0 },
          { type: 'choice', prompt: '«Самый большой»', promptLang: 'ru', options: ['najveći', 'veći', 'najveliki'], answer: 0 },
          { type: 'blank', ru: 'Это лучший город.', before: 'Ovo je ', after: ' grad.', answer: 'najbolji', options: ['najbolji', 'bolji', 'dobar'] },
          { type: 'match', pairs: [
            { sr: 'najbolji', ru: 'лучший' },
            { sr: 'najveći', ru: 'самый большой' },
            { sr: 'najlepši', ru: 'красивейший' },
            { sr: 'najmanji', ru: 'самый маленький' },
          ] },
          { type: 'build', ru: 'Это самый большой город.', sr: 'Ovo je najveći grad.', extra: ['najveći', 'veći'] },
          { type: 'transform', sr: 'Ovaj grad je veći.', ru: 'Этот город больше.', instruction: 'Сделайте «этот город самый большой»', options: ['Ovaj grad je najveći.', 'Ovaj grad je veći.', 'Ovaj grad je najbolji.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l38',
        titleRu: 'Наречия: brzo, sporo, dobro',
        titleSr: 'Prilozi',
        insight:
          'Наречия = средний род прилагательного: dobar → dobro (хорошо), brz → brzo (быстро), lep → lepo (красиво). Одна форма — два слова: dobar čovek (хороший человек), dobro čita (хорошо читает).',
        exercises: [
          { type: 'choice', prompt: '«Быстро»', promptLang: 'ru', options: ['brzo', 'brz', 'brza'], answer: 0 },
          { type: 'choice', prompt: '«Хорошо»', promptLang: 'ru', options: ['dobro', 'dobar', 'dobra'], answer: 0 },
          { type: 'blank', ru: 'Он быстро читает.', before: 'On ', after: ' čita.', answer: 'brzo', options: ['brzo', 'brz', 'brza'] },
          { type: 'match', pairs: [
            { sr: 'brzo', ru: 'быстро' },
            { sr: 'sporo', ru: 'медленно' },
            { sr: 'dobro', ru: 'хорошо' },
            { sr: 'lepo', ru: 'красиво' },
          ] },
          { type: 'build', ru: 'Она хорошо говорит.', sr: 'Ona dobro govori.', extra: ['dobro', 'dobar'] },
          { type: 'transform', sr: 'On je brz.', ru: 'Он быстрый.', instruction: 'Сделайте «он быстро читает»', options: ['On brzo čita.', 'On brz čita.', 'On brza čita.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l39',
        titleRu: 'Наречия места: ovde, tamo, gore',
        titleSr: 'Prilozi mesta',
        insight:
          'Место: ovde (здесь), tamo (там), gore (вверху), dole (внизу), napolju (снаружи), unutra (внутри). Пары противоположностей: gore/dole, napolju/unutra.',
        exercises: [
          { type: 'choice', prompt: '«Здесь»', promptLang: 'ru', options: ['ovde', 'tamo', 'gde'], answer: 0 },
          { type: 'choice', prompt: '«Вверху»', promptLang: 'ru', options: ['gore', 'dole', 'napolju'], answer: 0 },
          { type: 'blank', ru: 'Я здесь.', before: 'Ja sam ', after: '.', answer: 'ovde', options: ['ovde', 'tamo', 'gore'] },
          { type: 'match', pairs: [
            { sr: 'ovde', ru: 'здесь' },
            { sr: 'tamo', ru: 'там' },
            { sr: 'gore', ru: 'вверху' },
            { sr: 'dole', ru: 'внизу' },
          ] },
          { type: 'build', ru: 'Я иду туда.', sr: 'Idem tamo.', extra: ['ovde', 'gore'] },
          { type: 'minimal-pair', ru: 'Внизу', options: ['dole', 'gore'], answer: 0 },
        ],
      },
      {
        id: 's4u1l40',
        titleRu: 'Наречия времени: sada, kasnije, uvek',
        titleSr: 'Prilozi vremena',
        insight:
          'Время: sada (сейчас), kasnije (позже), ranije (раньше), odmah (сразу), uvek (всегда), nikad (никогда). «Ranije»/«kasnije» — сравнительные: rano → ranije, kasno → kasnije.',
        exercises: [
          { type: 'choice', prompt: '«Сейчас»', promptLang: 'ru', options: ['sada', 'kasnije', 'odmah'], answer: 0 },
          { type: 'choice', prompt: '«Всегда»', promptLang: 'ru', options: ['uvek', 'nikad', 'često'], answer: 0 },
          { type: 'blank', ru: 'Я читаю сейчас.', before: 'Čitam ', after: '.', answer: 'sada', options: ['sada', 'kasnije', 'nikad'] },
          { type: 'match', pairs: [
            { sr: 'sada', ru: 'сейчас' },
            { sr: 'kasnije', ru: 'позже' },
            { sr: 'ranije', ru: 'раньше' },
            { sr: 'uvek', ru: 'всегда' },
          ] },
          { type: 'build', ru: 'Я всегда читаю.', sr: 'Uvek čitam.', extra: ['uvek', 'nikad'] },
          { type: 'transform', sr: 'Čitam sada.', ru: 'Я читаю сейчас.', instruction: 'Сделайте «я всегда читаю»', options: ['Uvek čitam.', 'Nikad ne čitam.', 'Čitam kasnije.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l41',
        titleRu: 'Сколько раз: jednom, dva puta',
        titleSr: 'Puta',
        insight:
          'Количество раз: jednom (один раз), dva puta (два раза), tri puta (три раза), mnogo puta (много раз). «Put» — раз: jedan put, dva puta, pet puta.',
        exercises: [
          { type: 'choice', prompt: '«Один раз»', promptLang: 'ru', options: ['jednom', 'jedan put', 'prvi put'], answer: 0 },
          { type: 'choice', prompt: '«Два раза»', promptLang: 'ru', options: ['dva puta', 'dva put', 'drugi put'], answer: 0 },
          { type: 'blank', ru: 'Я читал три раза.', before: 'Čitao sam tri ', after: '.', answer: 'puta', options: ['put', 'puta', 'puti'] },
          { type: 'match', pairs: [
            { sr: 'jednom', ru: 'один раз' },
            { sr: 'dva puta', ru: 'два раза' },
            { sr: 'tri puta', ru: 'три раза' },
            { sr: 'mnogo puta', ru: 'много раз' },
          ] },
          { type: 'build', ru: 'Я был там два раза.', sr: 'Bio sam tamo dva puta.', extra: ['puta', 'put'] },
          { type: 'choice', prompt: 'Koliko puta?', promptLang: 'sr', options: ['Сколько раз?', 'Когда?', 'Где?', 'Как?'], answer: 0 },
        ],
      },
      {
        id: 's4u1l42',
        titleRu: 'Порядковые: prvi, drugi, treći',
        titleSr: 'Redni brojevi',
        insight:
          'Порядковые числительные: prvi (первый), drugi (второй), treći (третий), četvrti (четвёртый), peti (пятый). Согласуются по роду: prvi dan, prva knjiga, prvo mesto.',
        exercises: [
          { type: 'choice', prompt: '«Первый»', promptLang: 'ru', options: ['prvi', 'jedan', 'prv'], answer: 0 },
          { type: 'choice', prompt: '«Второй»', promptLang: 'ru', options: ['drugi', 'dva', 'drug'], answer: 0 },
          { type: 'blank', ru: 'Первый день.', before: '', after: ' dan.', answer: 'Prvi', options: ['Prvi', 'Prva', 'Prvo'] },
          { type: 'match', pairs: [
            { sr: 'prvi', ru: 'первый' },
            { sr: 'drugi', ru: 'второй' },
            { sr: 'treći', ru: 'третий' },
            { sr: 'četvrti', ru: 'четвёртый' },
          ] },
          { type: 'build', ru: 'Первая книга.', sr: 'Prva knjiga.', extra: ['prvi', 'druga'] },
          { type: 'transform', sr: 'Prvi dan.', ru: 'Первый день.', instruction: 'Сделайте «первая книга»', options: ['Prva knjiga.', 'Prvi knjiga.', 'Prvo knjiga.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l43',
        titleRu: 'Числа: sto, hiljadu, milion',
        titleSr: 'Brojevi: stotine',
        insight:
          'Сотни: sto, dvesta, trista, četiristo, petsto. Тысяча: hiljadu (dve hiljade — две тысячи). Миллион: dva miliona. Сотни не изменяются, тысячи и миллионы — существительные.',
        exercises: [
          { type: 'choice', prompt: '«Сто»', promptLang: 'ru', options: ['sto', 'st', 'stot'], answer: 0 },
          { type: 'choice', prompt: '«Двести»', promptLang: 'ru', options: ['dvesta', 'dva sto', 'dvadeset'], answer: 0 },
          { type: 'blank', ru: 'Две тысячи.', before: 'dve ', after: '.', answer: 'hiljade', options: ['hiljada', 'hiljade', 'hiljadu'] },
          { type: 'match', pairs: [
            { sr: 'sto', ru: 'сто' },
            { sr: 'dvesta', ru: 'двести' },
            { sr: 'trista', ru: 'триста' },
            { sr: 'hiljadu', ru: 'тысяча' },
          ] },
          { type: 'build', ru: 'Сто книг.', sr: 'Sto knjiga.', extra: ['sto', 'hiljadu'] },
          { type: 'choice', prompt: 'Petsto knjiga', promptLang: 'sr', options: ['Пятьсот книг', 'Пять книг', 'Пятьдесят книг', 'Пятнадцать книг'], answer: 0 },
        ],
      },
      {
        id: 's4u1l44',
        titleRu: 'Дата: koji je datum?',
        titleSr: 'Datum',
        insight:
          'Дата: «Koji je danas datum?» (какое сегодня число?). «Prvi maj» (первое мая), «drugi februar». Месяцы с маленькой буквы: januar, februar, mart — и все когнаты русским.',
        exercises: [
          { type: 'choice', prompt: 'Какое сегодня число?', promptLang: 'ru', options: ['Koji je danas datum?', 'Koliko je sati?', 'Koji je dan?', 'Kada je?'], answer: 0 },
          { type: 'blank', ru: 'Первое мая.', before: '', after: ' maj.', answer: 'Prvi', options: ['Prvi', 'Prva', 'Prvo'] },
          { type: 'choice', prompt: 'Drugi februar', promptLang: 'sr', options: ['Второе февраля', 'Второй февраль', 'Февраль второй', 'Два февраля'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'januar', ru: 'январь' },
            { sr: 'februar', ru: 'февраль' },
            { sr: 'mart', ru: 'март' },
            { sr: 'prvi maj', ru: 'первое мая' },
          ] },
          { type: 'build', ru: 'Сегодня первое мая.', sr: 'Danas je prvi maj.', extra: ['prvi', 'maj'] },
          { type: 'transform', sr: 'Danas je prvi maj.', ru: 'Сегодня первое мая.', instruction: 'Сделайте «завтра второе мая»', options: ['Sutra je drugi maj.', 'Sutra je prvi maj.', 'Danas je drugi maj.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l45',
        titleRu: 'Время: koliko je sati?',
        titleSr: 'Vreme',
        insight:
          'Время: «Koliko je sati?» (сколько времени?). «Pet sati» (пять часов), «u pet sati» (в пять часов), «pet i po» (полшестого), «deset do šest» (без десяти шесть). «Sati» после 2–4 — то же слово, что и род. п. мн.ч.',
        exercises: [
          { type: 'choice', prompt: 'Сколько времени?', promptLang: 'ru', options: ['Koliko je sati?', 'Koji je dan?', 'Kada je?', 'Koliko košta?'], answer: 0 },
          { type: 'choice', prompt: '«Пять часов»', promptLang: 'ru', options: ['pet sati', 'pet sat', 'peti sat'], answer: 0 },
          { type: 'blank', ru: 'В пять часов.', before: '', after: ' pet sati.', answer: 'U', options: ['U', 'Pre', 'Posle'] },
          { type: 'match', pairs: [
            { sr: 'koliko je sati?', ru: 'сколько времени?' },
            { sr: 'pet sati', ru: 'пять часов' },
            { sr: 'u pet sati', ru: 'в пять часов' },
            { sr: 'pet i po', ru: 'полшестого' },
          ] },
          { type: 'build', ru: 'Сейчас пять часов.', sr: 'Sada je pet sati.', extra: ['sada', 'pet'] },
          { type: 'choice', prompt: 'Sada je pet i po', promptLang: 'sr', options: ['Сейчас полшестого', 'Сейчас пять с половиной', 'Сейчас шесть с половиной', 'Сейчас пять часов'], answer: 0 },
        ],
      },
      {
        id: 's4u1l46',
        titleRu: 'Деньги: dinar, cena',
        titleSr: 'Novac',
        insight:
          'Деньги: dinar (динар), cena (цена), «koliko košta?» (сколько стоит?). «Košta sto dinara» (стоит сто динаров). «Skup» (дорогой), «jeftin» (дешёвый) — оба антонимы, оба в ходу.',
        exercises: [
          { type: 'choice', prompt: 'Сколько стоит?', promptLang: 'ru', options: ['Koliko košta?', 'Koliko je sati?', 'Koliko ima?', 'Koliko puta?'], answer: 0 },
          { type: 'blank', ru: 'Стоит сто динаров.', before: 'Košta sto ', after: '.', answer: 'dinara', options: ['dinar', 'dinara', 'dinari'] },
          { type: 'choice', prompt: 'Skupa knjiga', promptLang: 'sr', options: ['Дорогая книга', 'Дешёвая книга', 'Красная книга', 'Большая книга'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dinar', ru: 'динар' },
            { sr: 'cena', ru: 'цена' },
            { sr: 'skup', ru: 'дорогой' },
            { sr: 'jeftin', ru: 'дешёвый' },
          ] },
          { type: 'build', ru: 'Сколько стоит книга?', sr: 'Koliko košta knjiga?', extra: ['košta', 'knjiga'] },
          { type: 'transform', sr: 'Knjiga je skupa.', ru: 'Книга дорогая.', instruction: 'Сделайте «книга дешёвая»', options: ['Knjiga je jeftina.', 'Knjiga je skupa.', 'Knjiga je dobra.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l47',
        titleRu: 'Покупки: kupiti, platiti',
        titleSr: 'Kupovina',
        insight:
          'Покупки — видовые пары: kupovati/kupiti (покупать/купить), plaćati/platiti (платить/заплатить), prodavati/prodati (продавать/продать). Совершенный вид = одно завершённое действие.',
        exercises: [
          { type: 'choice', prompt: '«Купить» (сов. вид)', promptLang: 'ru', options: ['kupiti', 'kupovati', 'prodati'], answer: 0 },
          { type: 'choice', prompt: '«Заплатить»', promptLang: 'ru', options: ['platiti', 'plaćati', 'plaćen'], answer: 0 },
          { type: 'blank', ru: 'Я купил книгу.', before: 'Ja sam ', after: ' knjigu.', answer: 'kupio', options: ['kupio', 'kupovao', 'kupujem'] },
          { type: 'match', pairs: [
            { sr: 'kupiti', ru: 'купить' },
            { sr: 'platiti', ru: 'заплатить' },
            { sr: 'prodati', ru: 'продать' },
            { sr: 'naći', ru: 'найти' },
          ] },
          { type: 'build', ru: 'Я заплатил сто динаров.', sr: 'Platio sam sto dinara.', extra: ['platio', 'sto'] },
          { type: 'transform', sr: 'Kupujem knjigu.', ru: 'Я покупаю книгу.', instruction: 'Сделайте «я купил книгу»', options: ['Kupio sam knjigu.', 'Kupio sam knjige.', 'Kupujem knjige.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l48',
        titleRu: 'Магазин: prodavnica, pijaca',
        titleSr: 'Prodavnica',
        insight:
          'Места покупок: prodavnica (магазин), pijaca (рынок), knjižara (книжный), supermarket. «Idem u prodavnicu» (иду в магазин), «u prodavnici» (в магазине) — знакомая пара u/na.',
        exercises: [
          { type: 'choice', prompt: '«Магазин»', promptLang: 'ru', options: ['prodavnica', 'pijaca', 'knjižara'], answer: 0 },
          { type: 'choice', prompt: '«Рынок»', promptLang: 'ru', options: ['pijaca', 'prodavnica', 'supermarket'], answer: 0 },
          { type: 'blank', ru: 'Я в магазине.', before: 'Ja sam u ', after: '.', answer: 'prodavnici', options: ['prodavnica', 'prodavnici', 'prodavnicu'] },
          { type: 'match', pairs: [
            { sr: 'prodavnica', ru: 'магазин' },
            { sr: 'pijaca', ru: 'рынок' },
            { sr: 'knjižara', ru: 'книжный магазин' },
            { sr: 'supermarket', ru: 'супермаркет' },
          ] },
          { type: 'build', ru: 'Я иду в магазин.', sr: 'Idem u prodavnicu.', extra: ['prodavnicu', 'prodavnici'] },
          { type: 'transform', sr: 'Ja sam u prodavnici.', ru: 'Я в магазине.', instruction: 'Сделайте «я иду в магазин»', options: ['Idem u prodavnicu.', 'Idem u prodavnici.', 'Ja sam u prodavnicu.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l49',
        titleRu: 'Еда: doručak, ručak, večera',
        titleSr: 'Obroci',
        insight:
          'Приёмы пищи: doručak (завтрак), ručak (обед), večera (ужин). Глаголы образованы от существительных: doručak → doručkovati (завтракать), ručak → ručati, večera → večerati. Словообразование — та же морфема.',
        exercises: [
          { type: 'choice', prompt: '«Завтрак»', promptLang: 'ru', options: ['doručak', 'ručak', 'večera'], answer: 0 },
          { type: 'choice', prompt: '«Ужин»', promptLang: 'ru', options: ['večera', 'doručak', 'ručak'], answer: 0 },
          { type: 'blank', ru: 'Я завтракаю.', before: '', after: '.', answer: 'Doručkujem', options: ['Doručkujem', 'Ručam', 'Večeram'] },
          { type: 'match', pairs: [
            { sr: 'doručak', ru: 'завтрак' },
            { sr: 'ručak', ru: 'обед' },
            { sr: 'večera', ru: 'ужин' },
            { sr: 'doručkujem', ru: 'я завтракаю' },
          ] },
          { type: 'build', ru: 'Я обедаю в час.', sr: 'Ručam u jedan.', extra: ['ručam', 'večeram'] },
          { type: 'transform', sr: 'Doručkujem.', ru: 'Я завтракаю.', instruction: 'Сделайте «я ужинаю»', options: ['Večeram.', 'Ručam.', 'Doručkujem.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l50',
        titleRu: 'Ресторан: meni, račun',
        titleSr: 'Restoran',
        insight:
          'В ресторане: meni (меню), račun (счёт), konobar (официант), sto (стол). «Doneti meni» (принести меню), «platiti račun» (оплатить счёт), «rezervisati sto» (зарезервировать стол).',
        exercises: [
          { type: 'choice', prompt: '«Меню»', promptLang: 'ru', options: ['meni', 'račun', 'konobar'], answer: 0 },
          { type: 'choice', prompt: '«Счёт»', promptLang: 'ru', options: ['račun', 'meni', 'sto'], answer: 0 },
          { type: 'blank', ru: 'Принесите меню.', before: 'Donesite ', after: ', molim.', answer: 'meni', options: ['meni', 'račun', 'sto'] },
          { type: 'match', pairs: [
            { sr: 'meni', ru: 'меню' },
            { sr: 'račun', ru: 'счёт' },
            { sr: 'konobar', ru: 'официант' },
            { sr: 'sto', ru: 'стол' },
          ] },
          { type: 'build', ru: 'Я оплатил счёт.', sr: 'Platio sam račun.', extra: ['račun', 'meni'] },
          { type: 'choice', prompt: 'Rezervisao sam sto', promptLang: 'sr', options: ['Я зарезервировал стол', 'Я заказал меню', 'Я оплатил счёт', 'Я позвал официанта'], answer: 0 },
        ],
      },
      {
        id: 's4u1l51',
        titleRu: 'Путешествие: put, karta, stanica',
        titleSr: 'Putovanje',
        insight:
          'Путешествие: put (путь/поездка), karta (карта/билет), stanica (станция), aerodrom (аэропорт). «Kupiti kartu» (купить билет), «na stanici» (на станции), «putovati» (путешествовать).',
        exercises: [
          { type: 'choice', prompt: '«Билет»', promptLang: 'ru', options: ['karta', 'stanica', 'put'], answer: 0 },
          { type: 'choice', prompt: '«Станция»', promptLang: 'ru', options: ['stanica', 'aerodrom', 'karta'], answer: 0 },
          { type: 'blank', ru: 'Я на станции.', before: 'Ja sam na ', after: '.', answer: 'stanici', options: ['stanica', 'stanici', 'stanicu'] },
          { type: 'match', pairs: [
            { sr: 'put', ru: 'путь' },
            { sr: 'karta', ru: 'билет' },
            { sr: 'stanica', ru: 'станция' },
            { sr: 'aerodrom', ru: 'аэропорт' },
          ] },
          { type: 'build', ru: 'Я купил билет.', sr: 'Kupio sam kartu.', extra: ['kupio', 'karta'] },
          { type: 'transform', sr: 'Putujem u Srbiju.', ru: 'Я еду в Сербию.', instruction: 'Сделайте «я поеду в Сербию»', options: ['Putovaću u Srbiju.', 'Putovao sam u Srbiju.', 'Putujem u Srbiju.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l52',
        titleRu: 'Транспорт: voz, autobus, avion',
        titleSr: 'Prevoz',
        insight:
          'Транспорт: voz (поезд), autobus (автобус), avion (самолёт), bicikl (велосипед). Инструментал без предлога: «ići vozom» (ехать поездом), «ići peške» (идти пешком), «voziti bicikl» (ездить на велосипеде).',
        exercises: [
          { type: 'choice', prompt: '«Поезд»', promptLang: 'ru', options: ['voz', 'autobus', 'avion'], answer: 0 },
          { type: 'choice', prompt: '«Ехать поездом»', promptLang: 'ru', options: ['ići vozom', 'ići voz', 'voziti voz'], answer: 0 },
          { type: 'blank', ru: 'Я еду автобусом.', before: 'Idem ', after: '.', answer: 'autobusom', options: ['autobus', 'autobusom', 'autobusu'] },
          { type: 'match', pairs: [
            { sr: 'voz', ru: 'поезд' },
            { sr: 'autobus', ru: 'автобус' },
            { sr: 'avion', ru: 'самолёт' },
            { sr: 'bicikl', ru: 'велосипед' },
          ] },
          { type: 'build', ru: 'Я еду поездом.', sr: 'Idem vozom.', extra: ['vozom', 'autobusom'] },
          { type: 'transform', sr: 'Idem autobusom.', ru: 'Я еду автобусом.', instruction: 'Сделайте «я еду самолётом»', options: ['Idem avionom.', 'Idem avion.', 'Idem vozom.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l53',
        titleRu: 'Отель: soba, recepcija',
        titleSr: 'Hotel',
        insight:
          'Отель: soba (комната), recepcija (ресепшн), rezervacija (бронь), ključ (ключ). «Rezervisati sobu» (забронировать комнату), «soba sa dva kreveta» (комната с двумя кроватями).',
        exercises: [
          { type: 'choice', prompt: '«Комната»', promptLang: 'ru', options: ['soba', 'recepcija', 'ključ'], answer: 0 },
          { type: 'choice', prompt: '«Ключ»', promptLang: 'ru', options: ['ključ', 'soba', 'recepcija'], answer: 0 },
          { type: 'blank', ru: 'Я забронировал комнату.', before: 'Rezervisao sam ', after: '.', answer: 'sobu', options: ['soba', 'sobe', 'sobu'] },
          { type: 'match', pairs: [
            { sr: 'soba', ru: 'комната' },
            { sr: 'recepcija', ru: 'ресепшн' },
            { sr: 'rezervacija', ru: 'бронь' },
            { sr: 'ključ', ru: 'ключ' },
          ] },
          { type: 'build', ru: 'Комната с двумя кроватями.', sr: 'Soba sa dva kreveta.', extra: ['sa', 'dva'] },
          { type: 'transform', sr: 'Rezervisao sam sobu.', ru: 'Я забронировал комнату.', instruction: 'Сделайте вопрос', options: ['Da li ste rezervisali sobu?', 'Rezervisali ste sobu?', 'Sobu ste rezervisali?'], answer: 0 },
        ],
      },
      {
        id: 's4u1l54',
        titleRu: 'Работа: posao, kancelarija',
        titleSr: 'Posao',
        insight:
          'Работа: posao (работа), kancelarija (офис), kolega (коллега), šef (начальник), plata (зарплата). «Raditi u kancelariji» (работать в офисе), «ići na posao» (идти на работу), «dobiti platu» (получить зарплату).',
        exercises: [
          { type: 'choice', prompt: '«Работа»', promptLang: 'ru', options: ['posao', 'kancelarija', 'plata'], answer: 0 },
          { type: 'choice', prompt: '«Зарплата»', promptLang: 'ru', options: ['plata', 'posao', 'kolega'], answer: 0 },
          { type: 'blank', ru: 'Я работаю в офисе.', before: 'Radim u ', after: '.', answer: 'kancelariji', options: ['kancelarija', 'kancelariji', 'kancelariju'] },
          { type: 'match', pairs: [
            { sr: 'posao', ru: 'работа' },
            { sr: 'kancelarija', ru: 'офис' },
            { sr: 'kolega', ru: 'коллега' },
            { sr: 'plata', ru: 'зарплата' },
          ] },
          { type: 'build', ru: 'Я иду на работу.', sr: 'Idem na posao.', extra: ['na', 'posao'] },
          { type: 'transform', sr: 'Radim u kancelariji.', ru: 'Я работаю в офисе.', instruction: 'Сделайте «я иду на работу»', options: ['Idem na posao.', 'Idem u kancelariju.', 'Radim na poslu.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l55',
        titleRu: 'Здоровье: lekar, bolnica',
        titleSr: 'Zdravlje',
        insight:
          'Здоровье: lekar (врач), bolnica (больница), apoteka (аптека), lek (лекарство), bolest (болезнь). «Ići kod lekara» (идти к врачу), «kupiti lek» (купить лекарство), «biti bolestan» (быть больным).',
        exercises: [
          { type: 'choice', prompt: '«Врач»', promptLang: 'ru', options: ['lekar', 'bolnica', 'apoteka'], answer: 0 },
          { type: 'choice', prompt: '«Лекарство»', promptLang: 'ru', options: ['lek', 'lekar', 'bolest'], answer: 0 },
          { type: 'blank', ru: 'Я иду к врачу.', before: 'Idem kod ', after: '.', answer: 'lekara', options: ['lekar', 'lekara', 'lekari'] },
          { type: 'match', pairs: [
            { sr: 'lekar', ru: 'врач' },
            { sr: 'bolnica', ru: 'больница' },
            { sr: 'apoteka', ru: 'аптека' },
            { sr: 'lek', ru: 'лекарство' },
          ] },
          { type: 'build', ru: 'Я купил лекарство.', sr: 'Kupio sam lek.', extra: ['kupio', 'lek'] },
          { type: 'transform', sr: 'Ja sam bolestan.', ru: 'Я болен.', instruction: 'Сделайте «я иду к врачу»', options: ['Idem kod lekara.', 'Idem u bolnicu.', 'Kupujem lek.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l56',
        titleRu: 'Чувства: srećan, tužan, ljutan',
        titleSr: 'Emocije',
        insight:
          'Чувства: srećan (счастливый), tužan (грустный), ljutan (злой), umoran (уставший), uzbuđen (взволнованный). Согласуются: srećan čovek, srećna žena, srećno dete.',
        exercises: [
          { type: 'choice', prompt: '«Счастливый»', promptLang: 'ru', options: ['srećan', 'tužan', 'ljutan'], answer: 0 },
          { type: 'choice', prompt: '«Грустный»', promptLang: 'ru', options: ['tužan', 'srećan', 'umoran'], answer: 0 },
          { type: 'blank', ru: 'Я счастлив.', before: 'Ja sam ', after: '.', answer: 'srećan', options: ['srećan', 'srećna', 'srećno'] },
          { type: 'match', pairs: [
            { sr: 'srećan', ru: 'счастливый' },
            { sr: 'tužan', ru: 'грустный' },
            { sr: 'ljutan', ru: 'злой' },
            { sr: 'umoran', ru: 'уставший' },
          ] },
          { type: 'build', ru: 'Она грустная.', sr: 'Ona je tužna.', extra: ['tužna', 'srećna'] },
          { type: 'transform', sr: 'Ja sam srećan.', ru: 'Я счастлив.', instruction: 'Сделайте «я устал»', options: ['Ja sam umoran.', 'Ja sam tužan.', 'Ja sam srećan.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l57',
        titleRu: 'Мнение: mislim da, po meni',
        titleSr: 'Mišljenje',
        insight:
          'Мнение: «Mislim da...» (я думаю, что...), «Po meni» (мне кажется/по мне). Отрицание ставится в придаточную: «Mislim da nije tako» (думаю, что это не так), а не «Ne mislim da...» — сербская привычка.',
        exercises: [
          { type: 'choice', prompt: 'Я думаю, что это хорошо', promptLang: 'ru', options: ['Mislim da je to dobro', 'Mislim da ne je to dobro', 'Ne mislim da to je dobro'], answer: 0 },
          { type: 'choice', prompt: 'Я думаю, что это не так', promptLang: 'ru', options: ['Mislim da nije tako', 'Ne mislim da je tako', 'Mislim da je tako'], answer: 0 },
          { type: 'blank', ru: 'По мне, это хорошо.', before: '', after: ', to je dobro.', answer: 'Po meni', options: ['Po meni', 'Mislim', 'U mom mišljenju'] },
          { type: 'match', pairs: [
            { sr: 'mislim da', ru: 'я думаю, что' },
            { sr: 'mislim da ne', ru: 'я думаю, что не' },
            { sr: 'po meni', ru: 'по мне' },
            { sr: 'po mom mišljenju', ru: 'по моему мнению' },
          ] },
          { type: 'build', ru: 'Я думаю, что сербский лёгкий.', sr: 'Mislim da je srpski lak.', extra: ['mislim', 'da'] },
          { type: 'transform', sr: 'Mislim da je dobro.', ru: 'Я думаю, что это хорошо.', instruction: 'Сделайте отрицание', options: ['Mislim da nije dobro.', 'Ne mislim da je dobro.', 'Mislim da ne je dobro.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l58',
        titleRu: 'Связки: dok, čim, pre nego što',
        titleSr: 'Vremenske veze',
        insight:
          'Временные связки: dok (пока), čim (как только), pre nego što (прежде чем). «Dok čitam, pijem čaj» (пока читаю, пью чай), «Čim dođe, javim» (как придёт — сообщу), «Pre nego što ideš, javi» (прежде чем уйдёшь — сообщи).',
        exercises: [
          { type: 'choice', prompt: '«Пока»', promptLang: 'ru', options: ['dok', 'čim', 'pre nego što'], answer: 0 },
          { type: 'choice', prompt: '«Как только»', promptLang: 'ru', options: ['čim', 'dok', 'pre nego što'], answer: 0 },
          { type: 'blank', ru: 'Пока читаю, пью чай.', before: '', after: ' čitam, pijem čaj.', answer: 'Dok', options: ['Dok', 'Čim', 'Pre'] },
          { type: 'match', pairs: [
            { sr: 'dok', ru: 'пока' },
            { sr: 'čim', ru: 'как только' },
            { sr: 'pre nego što', ru: 'прежде чем' },
            { sr: 'Dok čitam, pijem čaj.', ru: 'Пока читаю, пью чай.' },
          ] },
          { type: 'build', ru: 'Как придёт, сообщу.', sr: 'Čim dođe, javim.', extra: ['čim', 'dok'] },
          { type: 'transform', sr: 'Dok čitam, pijem čaj.', ru: 'Пока читаю, пью чай.', instruction: 'Сделайте «как придёт, сообщу»', options: ['Čim dođe, javim.', 'Dok dođe, javim.', 'Pre nego što dođe, javim.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l59',
        titleRu: 'Уступка: iako, mada',
        titleSr: 'Ustupne veze',
        insight:
          'Уступка: iako (хотя): «Iako je hladno, idem» (хотя холодно — иду). «Mada» — синоним. «I pored toga što» (несмотря на то что) — развёрнутый вариант. Уступка — главная связка для аргументации.',
        exercises: [
          { type: 'choice', prompt: '«Хотя»', promptLang: 'ru', options: ['iako', 'dok', 'jer'], answer: 0 },
          { type: 'choice', prompt: 'Хотя холодно, иду', promptLang: 'ru', options: ['Iako je hladno, idem', 'Iako je hladno, ne idem', 'Jer je hladno, idem'], answer: 0 },
          { type: 'blank', ru: 'Хотя идёт дождь, иду.', before: '', after: ' pada kiša, idem.', answer: 'Iako', options: ['Iako', 'Dok', 'Jer'] },
          { type: 'match', pairs: [
            { sr: 'iako', ru: 'хотя' },
            { sr: 'mada', ru: 'хотя (синоним)' },
            { sr: 'i pored toga što', ru: 'несмотря на то что' },
            { sr: 'Iako je hladno, idem.', ru: 'Хотя холодно, иду.' },
          ] },
          { type: 'build', ru: 'Хотя я устал, работаю.', sr: 'Iako sam umoran, radim.', extra: ['iako', 'jer'] },
          { type: 'transform', sr: 'Jer je hladno, ne idem.', ru: 'Потому что холодно, не иду.', instruction: 'Сделайте «хотя холодно, иду»', options: ['Iako je hladno, idem.', 'Iako je hladno, ne idem.', 'Jer je hladno, idem.'], answer: 0 },
        ],
      },
      {
        id: 's4u1l60',
        titleRu: 'Связи: итоговая практика',
        titleSr: 'Veze: završna vežba',
        insight:
          'Итог модуля: kondicional (bih), причастия (čitajući/pročitavši), пассив (napisan), se-глаголы, предлоги (kod/kroz/uz/ka), связки (iako/dok/čim). Всё вместе — связная речь уровня B1.',
        exercises: [
          { type: 'choice', prompt: '«Если бы я знал, я бы пришёл»', promptLang: 'ru', options: ['Da sam znao, bio bih došao', 'Ako znam, doći ću', 'Znam, pa dolazim'], answer: 0 },
          { type: 'blank', ru: 'Прочитав письмо, она улыбнулась.', before: '', after: ' pismo, osmehnula se.', answer: 'Pročitavši', options: ['Pročitavši', 'Pročitala', 'Pročitana'] },
          { type: 'choice', prompt: 'Kuća se gradi', promptLang: 'sr', options: ['Дом строится', 'Дом построен', 'Я строю дом', 'Дом строит'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'iako', ru: 'хотя' },
            { sr: 'dok', ru: 'пока' },
            { sr: 'kod', ru: 'у' },
            { sr: 'bih', ru: 'бы' },
          ] },
          { type: 'build', ru: 'Хотя я устал, читаю.', sr: 'Iako sam umoran, čitam.', extra: ['iako', 'sam'] },
          { type: 'transform', sr: 'On je napisao knjigu.', ru: 'Он написал книгу.', instruction: 'Сделайте пассив', options: ['Knjiga je napisana.', 'Knjiga se piše.', 'Knjiga je napisao.'], answer: 0 },
          { type: 'minimal-pair', ru: 'Мне бы хотелось пойти', options: ['Voleo bih da idem', 'Voleo sam da idem'], answer: 0 },
        ],
      },
    ],
  },
];
