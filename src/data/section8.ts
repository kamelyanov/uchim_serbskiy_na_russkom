import type { Theme } from '../types';

// Section 8 — Модуль 9 (C1): «Свободное владение».
// Ось: культура речи (норма и варианты, типичные ошибки), живой дискурс
// (реплики-связки, управление разговором), язык и мир (культурные коды,
// историзмы, региональная лексика), итоговая беглость C1.
// Идентификаторы уроков сохранены (s8u1l1..l52; старые s8u1l1..l36 совпадают).

export const section8Units: Theme[] = [
  {
    id: 's8u1',
    titleRu: 'Культура речи',
    titleSr: 'Kultura govora',
    icon: 'Feather',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Норма и вариант',
        paragraphs: [
          'Сербская языковая культура — баланс кодифицированной нормы (Matica srpska, Rečnik) и живого употребления. Двойное отрицание («Nikad nisam rekao» — «никогда не говорил») — НЕ ошибка, а норма: отрицание «не» требует себе союзника (ništa, nikad, niko).',
          'Многие «ошибки» — просто регистр: «izvinjavam se» вместо «izvinite» невежливо в официальной ситуации, но нормально в дружеской переписке.',
        ],
        examples: [
          { sr: 'Nikad ničega nisam kupio.', ru: 'Никогда ничего не покупал (норма!).' },
          { sr: 'Izvinite na čekanju.', ru: 'Извините за ожидание (вежл.).' },
        ],
      },
      {
        heading: 'Типичные промахи даже носителей',
        paragraphs: [
          'Гиперкоррекция: «meni i tebi» (правильно, датив) вместо «mene i tebe»; «brže nego što» вместо «brže što». Тавтология: «istina je ta» — «правда — это так» (лишнее).',
          'Калька с русского опаснее всего: «učestvovati u» (правильно), но «sudelovati» не существует; «nadam se da ću» — надеюсь, что — ок, но «надеяться на» = «nadati se da», а не «nadam na».',
        ],
        examples: [
          { sr: 'Daj meni, ne njemu.', ru: 'Дай мне, а не ему (датив верен).' },
          { sr: 'On je brži nego što misliš.', ru: 'Он быстрее, чем ты думаешь.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's8u1l1',
        titleRu: 'Что такое языковая норма',
        titleSr: 'Šta je jezička norma',
        insight:
          'Сербская норма кодирует Matica srpska («Матица сербская») — старейшее культурное общество (1826). Но норма — не тюрьма: разговорная речь живёт своими законами. C1 — это умение чувствовать, где норма обязательна, а где вариант.',
        exercises: [
          { type: 'choice', prompt: 'Кто кодирует сербскую языковую норму?', promptLang: 'ru', options: ['Matica srpska', 'Vlada Srbije', 'Radio Beograd', 'Univerzitet u Novom Sadu (только)'], answer: 0 },
          { type: 'choice', prompt: 'Norma nije zatvor, nego putokaz.', promptLang: 'sr', options: ['Норма — не тюрьма, а путеводитель.', 'Норма — тюрьма без пути.', 'Путеводитель — это норма тюрьмы.', 'Норма и путь — одно.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'jezička norma', ru: 'языковая норма' },
            { sr: 'Matica srpska', ru: 'Матица сербская' },
            { sr: 'rečnik', ru: 'словарь' },
            { sr: 'pravopis', ru: 'правописание' },
            { sr: 'upotreba', ru: 'употребление' },
          ] },
          { type: 'blank', ru: 'Норма описывает живое употребление.', before: 'Norma opisuje živu ', after: '.', answer: 'upotrebu', options: ['upotrebu', 'zatvor', 'rečnik', 'maticu'] },
          { type: 'build', ru: 'Матица сербская издаёт словарь.', sr: 'Matica srpska izdaje rečnik.', extra: ['norma', 'upotreba'] },
          { type: 'choice', prompt: 'Какое утверждение верно?', promptLang: 'ru', options: ['Разговорная речь имеет свои нормы.', 'Норма запрещает разговорную речь.', 'Словарь — единственный источник.', 'Норма не меняется никогда.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l2',
        titleRu: 'Норма и живое употребление',
        titleSr: 'Norma i živa upotreba',
        insight:
          'Норма фиксирует письменную речь, но разговор гибче: «šta ćemo» вместо «šta ćemo raditi», «idem u grad» без предлога движения... Носитель чувствует границу интуитивно; ваша задача — копировать уверенность.',
        exercises: [
          { type: 'choice', prompt: 'Разговорное «Что будем (делать)?»', promptLang: 'ru', options: ['Šta ćemo?', 'Šta ćemo raditi uvek?', 'Što radimo?', 'Kuda ćemo?'], answer: 0 },
          { type: 'choice', prompt: 'Idem u grad.', promptLang: 'sr', options: ['Иду в город.', 'Иду из города.', 'Я в городе.', 'Город идёт.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'šta ćemo', ru: 'что будем (разг.)' },
            { sr: 'idem u grad', ru: 'иду в город' },
            { sr: 'hajde', ru: 'давай(те)' },
            { sr: 'vredi pokušati', ru: 'стоит попробовать' },
            { sr: 'kako ide', ru: 'как дела (разг.)' },
          ] },
          { type: 'blank', ru: 'Давай попробуем!', before: '', after: ' da probamo!', answer: 'Hajde', options: ['Hajde', 'Vredi', 'Idem', 'Kako'] },
          { type: 'build', ru: 'Иду в город, нужно купить хлеб.', sr: 'Idem u grad, treba mi hleb.', extra: ['izlazim', 'gradu'] },
          { type: 'transform', sr: 'Šta ćemo raditi večeras?', ru: 'Что будем делать вечером?', instruction: 'Скажите как разговорное сокращение', options: ['Šta ćemo večeras?', 'Šta radimo uvek?', 'Šta je radilo?', 'Radimo večeras?'], answer: 0 },
        ],
      },
      {
        id: 's8u1l3',
        titleRu: 'Двойное отрицание — не ошибка!',
        titleSr: 'Dvostruka negacija nije greška!',
        insight:
          'В отличие от русского школьного правила, сербское требует «согласованного отрицания»: «Nikad nisam ništa čuo» — «Никогда ничего не слышал». Частица ne и ni- слово усиливают друг друга. Это славянская старая норма, которую сербский сохранил полнее русского.',
        exercises: [
          { type: 'choice', prompt: 'Я никогда ничего не слышал (норма).', promptLang: 'ru', options: ['Nikad nisam ništa čuo.', 'Nikad sam ništa čuo.', 'Nisam nikad čuo ništa?', 'Nikad čuo ništa sam.'], answer: 0 },
          { type: 'choice', prompt: 'Niko nigde ne ide.', promptLang: 'sr', options: ['Никто никуда не идёт.', 'Кто-то куда-то не идёт.', 'Никто идёт везде.', 'Кто нигде?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nikad ne', ru: 'никогда не' },
            { sr: 'ništa ne', ru: 'ничего не' },
            { sr: 'niko ne', ru: 'никто не' },
            { sr: 'nigde ne', ru: 'нигде не' },
            { sr: 'ni jedan ne', ru: 'ни один не' },
          ] },
          { type: 'blank', ru: 'Никто ничего не знает.', before: '', after: ' ništa ne zna.', answer: 'Niko', options: ['Niko', 'Ko', 'Nigde', 'Jedan'] },
          { type: 'build', ru: 'Я ничего не понимаю.', sr: 'Ne razumem ništa.', extra: ['svе', 'uvek'] },
          { type: 'transform', sr: 'Ne znam.', ru: 'Не знаю.', instruction: 'Усильте: «Ничего не знаю» (согласованное отрицание)', options: ['Ne znam ništa.', 'Znam ništa.', 'Ne znam nešto.', 'Ne znam ni.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l4',
        titleRu: 'Извините по-сербски: izvinite ili izvini',
        titleSr: 'Izvinite ili izvini',
        insight:
          '«Izvini» — друзьям, «izvinite» — всем остальным. Есть ещё «izvinjavam se» (формально-письменное) и разговорное «opsuj» (грубоватое «упс»). Степень извинения = степень вежливости.',
        exercises: [
          { type: 'choice', prompt: 'Извините (вежливо, незнакомому).', promptLang: 'ru', options: ['Izvinite.', 'Izvini.', 'Opsuj.', 'Hvala.'], answer: 0 },
          { type: 'choice', prompt: 'Izvini, kasnim.', promptLang: 'sr', options: ['Извини, опаздываю (другу).', 'Извините, опаздываю (начальнику).', 'Спасибо, опаздываю.', 'Упс, шагай.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'izvini', ru: 'извини (другу)' },
            { sr: 'izvinite', ru: 'извините (вежл.)' },
            { sr: 'izvinjavam se', ru: 'прошу прощения (письм.)' },
            { sr: 'opsuj', ru: 'упс (разг.)' },
            { sr: 'nema na čemu', ru: 'не за что' },
          ] },
          { type: 'blank', ru: 'Прошу прощения за опоздание (письменно).', before: '', after: ' se na kašnjenju.', answer: 'Izvinjavam', options: ['Izvinjavam', 'Izvini', 'Opsuj', 'Hvalim'] },
          { type: 'build', ru: '— Извините. — Не за что.', sr: '— Izvinite. — Nema na čemu.', extra: ['opsuj', 'hvala'] },
          { type: 'transform', sr: 'Izvini!', ru: 'Извини!', instruction: 'Сделайте вежливее для незнакомого человека', options: ['Izvinite!', 'Izvini baš!', 'Opsuj!', 'Hvala!'], answer: 0 },
        ],
      },
      {
        id: 's8u1l5',
        titleRu: 'Гиперкоррекция: не перехитри себя',
        titleSr: 'Hiperkorekcija',
        insight:
          'Гиперкоррекция — «исправление» верного на неверное из страха ошибки: «brže nego što» — правильно, но люди говорят «brže što» (просторечие). Или «meni i tebi» (датив) везде, даже где нужен akuzativ «mene i tebe». Норма знает меру.',
        exercises: [
          { type: 'choice', prompt: 'Он быстрее, чем ты думаешь (норма).', promptLang: 'ru', options: ['On je brži nego što misliš.', 'On je brži što misliš.', 'On je brži od misliš.', 'On brže misli.'], answer: 0 },
          { type: 'choice', prompt: 'Vidim njega i tebe.', promptLang: 'sr', options: ['Вижу его и тебя (аккузатив верен).', 'Вижу ёмy и тебе.', 'Он и ты видны.', 'Я вижу себя.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nego što', ru: 'чем (сравн.)' },
            { sr: 'mene i tebe', ru: 'меня и тебя (вин.)' },
            { sr: 'meni i tebi', ru: 'мне и тебе (дат.)' },
            { sr: 'hiperkorekcija', ru: 'гиперкоррекция' },
            { sr: 'pogrešno', ru: 'ошибочно' },
          ] },
          { type: 'blank', ru: 'Дай мне и ему (датив).', before: 'Daj ', after: ' i njemu.', answer: 'meni', options: ['meni', 'mene', 'moj', 'ja'] },
          { type: 'build', ru: 'Это дороже, чем кажется.', sr: 'To je skuplje nego što izgleda.', extra: ['od', 'što ne'] },
          { type: 'transform', sr: 'On je jak. Ja sam slab.', ru: 'Он сильный. Я слабый.', instruction: 'Сравните правильно: «Сильнее, чем я»', options: ['On je jači nego što sam ja.', 'On je jači od sam ja.', 'On jači nego ja sam slab.', 'On je jak ja.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l6',
        titleRu: 'Ловушки управления',
        titleSr: 'Zamke upravljanja',
        insight:
          'Глаголы с непривычным управлением — мина C1: «suditi nekome» (судить кому), «diviti se nečemu» (восхищаться чем), «nadam se da» (надеюсь, что), но «učim se za ispit» (готовлюсь к экзамену). Русская «надеяться на» ≠ сербское «nadati se da».',
        exercises: [
          { type: 'choice', prompt: 'Я восхищаюсь этой книгой (инструменталис).', promptLang: 'ru', options: ['Divim se ovoj knjizi.', 'Divim ovu knjigu.', 'Divim se na knjigu.', 'Divim knjiga.'], answer: 0 },
          { type: 'choice', prompt: 'Nadam se da će doći.', promptLang: 'sr', options: ['Надеюсь, что придёт.', 'Надеюсь на приход.', 'Надеюсь его.', 'Он надеется на меня.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'diviti se', ru: 'восхищаться (+ твор.)' },
            { sr: 'nadati se', ru: 'надеяться (на da)' },
            { sr: 'suditi', ru: 'судить (кому)' },
            { sr: 'učiti se', ru: 'готовиться (к чему)' },
            { sr: 'žaliti se', ru: 'жаловаться (на что)' },
          ] },
          { type: 'blank', ru: 'Он жалуется на головную боль.', before: 'Žali se ', after: ' glavobolju.', answer: 'na', options: ['na', 'o', 'za', 'se'] },
          { type: 'build', ru: 'Я готовлюсь к экзамену.', sr: 'Učim se za ispit.', extra: ['od', 'ispita'] },
          { type: 'transform', sr: 'Volim ovu knjigu.', ru: 'Я люблю эту книгу.', instruction: 'Скажите «восхищаюсь» (другой падеж!)', options: ['Divim se ovoj knjizi.', 'Divim ovu knjigu.', 'Volim se ovoj knjizi.', 'Divim na knjigu.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l7',
        titleRu: 'Кальки с русского',
        titleSr: 'Kalk sa ruskog',
        insight:
          'Сербский и русский — «близкие языки»: когнаты помогают, но калька убивает. «Učestvovati u raspravi» — правильно; «sudelovati» — бэкъ. «Sretan put» — счастливого пути, но «счастливая жизнь» — «srećan život», не «sretan» в значении «удачный». Проверяйте управление.',
        exercises: [
          { type: 'choice', prompt: 'Участвовать в дискуссии (норма).', promptLang: 'ru', options: ['učestvovati u diskusiji', 'sudelovati u diskusiji', 'učiti u diskusiji', 'ići u diskusiju'], answer: 0 },
          { type: 'choice', prompt: 'Srećan život.', promptLang: 'sr', options: ['Счастливая жизнь.', 'Удачный путь.', 'Добрый вечер.', 'Светлый день.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'učestvovati u', ru: 'участвовать в' },
            { sr: 'srećan život', ru: 'счастливая жизнь' },
            { sr: 'sretan put', ru: 'счастливого пути' },
            { sr: 'upravljanje', ru: 'управление' },
            { sr: 'proveriti', ru: 'проверить' },
          ] },
          { type: 'blank', ru: 'Проверь управление в словаре.', before: '', after: ' upravljanje u rečniku.', answer: 'Proveri', options: ['Proveri', 'Pokupi', 'Pokreni', 'Pusti'] },
          { type: 'build', ru: 'Он участвует во всех спорах.', sr: 'On učestvuje u svim raspravama.', extra: ['sudeluje', 'izlazi'] },
          { type: 'choice', prompt: 'Какое слово — НЕНАСТОЯЩАЯ калькa (ошибка)?', promptLang: 'ru', options: ['sudelovati', 'učestvovati', 'proizvoditi', 'razumeti'], answer: 0 },
        ],
      },
      {
        id: 's8u1l8',
        titleRu: 'Как вежливо поправить',
        titleSr: 'Kako ljubazno ispraviti',
        insight:
          'Поправлять — высокое искусство C1. Формула: сомнение + предположение о правоте собеседника: «Nisam siguran da je tako — mislim da se kaže...». Никогда «To je pogrešno!», почти всегда «Čini mi se da...».',
        exercises: [
          { type: 'choice', prompt: 'Кажется, говорят не так, а…', promptLang: 'ru', options: ['Čini mi se da se ne kaže tako, nego...', 'To je pogrešno, gluposti!', 'Niko ne zna.', 'Uvek si u pravu.'], answer: 0 },
          { type: 'choice', prompt: 'Nisam siguran da je to tačno rečeno.', promptLang: 'sr', options: ['Не уверен, что это сказано верно (мягкая поправка).', 'Я точно знаю — ошибка.', 'Это точно так.', 'Не знаю, как сказано.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nisam siguran da', ru: 'не уверен, что' },
            { sr: 'čini mi se da se kaže', ru: 'кажется, говорят' },
            { sr: 'moglo bi se reći i', ru: 'можно было бы сказать и' },
            { sr: 'drugačije rečeno', ru: 'иначе говоря' },
            { sr: 'ispravi me ako grešim', ru: 'поправь меня, если ошибаюсь' },
          ] },
          { type: 'blank', ru: 'Поправь меня, если я ошибаюсь.', before: '', after: ' me ako grešim.', answer: 'Ispravi', options: ['Ispravi', 'Greši', 'Sudim', 'Znam'] },
          { type: 'build', ru: 'Не уверен, что это так.', sr: 'Nisam siguran da je to tako.', extra: ['znam', 'sigurno'] },
          { type: 'transform', sr: 'To je pogrešno.', ru: 'Это неправильно.', instruction: 'Смягчите поправку: «Кажется, не совсем так»', options: ['Čini mi se da nije baš tako.', 'To je tačno.', 'Pogrešno je sigurno!', 'Nikad nije tako.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l9',
        titleRu: 'Тавтология и лишние слова',
        titleSr: 'Tautologija',
        insight:
          '«Istina je ta da...» — классическая тавтология (правда есть такая). Лишние «uopšte» (вообще): «Ne znam uopšte» — эмоционально ок в разговоре, но в речи писателя режется. Экономия слов = сила стиля.',
        exercises: [
          { type: 'choice', prompt: 'Какая фраза — тавтология?', promptLang: 'ru', options: ['Istina je ta da...', 'Činjenica je da...', 'Poznato je da...', 'Jasno je da...'], answer: 0 },
          { type: 'choice', prompt: 'Ne znam uopšte.', promptLang: 'sr', options: ['Я вообще не знаю (эмоц., разг.).', 'Я знаю всё.', 'Вообще-то я знаю.', 'Не знаю вообще (никогда).'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'tautologija', ru: 'тавтология' },
            { sr: 'istina je ta', ru: '«правда есть такая» (лишнее)' },
            { sr: 'uopšte', ru: 'вообще' },
            { sr: 'ekonomija reči', ru: 'экономия слов' },
            { sr: 'višak', ru: 'лишнее' },
          ] },
          { type: 'blank', ru: '«Правда есть так, что…» — лишние слова.', before: '«Istina je ', after: '...» — višak reči.', answer: 'ta', options: ['ta', 'to', 'tamo', 'tako'] },
          { type: 'build', ru: 'Экономия слов украшает стиль.', sr: 'Ekonomija reči krase stil.', extra: ['tautologija', 'uopšte'] },
          { type: 'transform', sr: 'Istina je ta da kasnim.', ru: 'Правда в том, что я опаздываю.', instruction: 'Уберите тавтологию', options: ['Istina je da kasnim.', 'Ta istina je kasnim.', 'Istina je ta istina.', 'Kasnim istina ta.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l10',
        titleRu: 'Паузы и связки устной речи',
        titleSr: 'Pauze i veze',
        insight:
          'Устная речь держится на «znate», «onda», «pa», «znači» — аналогах русских «ну», «значит», «понимаете». Они не мусор, а смазка: дают слушателю время и вам — воздух. Но в письме их вычищают.',
        exercises: [
          { type: 'choice', prompt: '«Понимаете, дело вот в чём…»', promptLang: 'ru', options: ['Znate, stvar je ovakva...', 'Znam ja, stvar je...', 'Znaš li, stvar...', 'Znanje je stvar.'], answer: 0 },
          { type: 'choice', prompt: 'Pa, onda, znači...', promptLang: 'sr', options: ['Ну, значит, так… (связки речи)', 'Да, тогда, точно.', 'Батя, ондатра, знак.', 'Хлеб, вода, соль.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'znate', ru: 'понимаете (связка)' },
            { sr: 'onda', ru: 'ну / тогда' },
            { sr: 'pa', ru: 'ну (связка)' },
            { sr: 'znači', ru: 'значит' },
            { sr: 'dakle', ru: 'итак' },
          ] },
          { type: 'blank', ru: 'Ну, тогда расскажи.', before: '', after: ', onda ispričaj.', answer: 'Pa', options: ['Pa', 'Znate', 'Znači', 'Dakle'] },
          { type: 'build', ru: 'Значит, мы встречаемся в семь.', sr: 'Znači, vidimo se u sedam.', extra: ['onda', 'pa'] },
          { type: 'choice', prompt: 'Что из этого НЕ связка устной речи?', promptLang: 'ru', options: ['svakako', 'pa', 'onda', 'znači'], answer: 0 },
        ],
      },
      {
        id: 's8u1l11',
        titleRu: 'Стилевые промахи',
        titleSr: 'Stilske greške',
        insight:
          '«Bre» на деловом совещании — промах регистра (как русское «блин» в докладе). «Kume» — кумовской обращение, только для своих. Правило C1: одёжка слова должна совпадать с одёжкой ситуации.',
        exercises: [
          { type: 'choice', prompt: 'Что НЕУМЕСТНО на деловом совещании?', promptLang: 'ru', options: ['Bre, slušaj!', 'Izvolite, govorite.', 'Možemo da počnemo?', 'Hvala na pažnji.'], answer: 0 },
          { type: 'choice', prompt: 'Kume, kako si?', promptLang: 'sr', options: ['Кум, как ты? (близкое обращение)', 'Господин, как дела?', 'Кумир, привет.', 'Кумулятивный вопрос.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bre', ru: 'эй/вот (разг. усил.)' },
            { sr: 'kume', ru: 'кум (обращение)' },
            { sr: 'promah', ru: 'промах' },
            { sr: 'nа раskrsku', ru: 'на перекрёстке' },
            { sr: 'svoj čovek', ru: 'свой человек' },
          ] },
          { type: 'blank', ru: 'Это промах регистра.', before: 'To je promah ', after: '.', answer: 'registra', options: ['registra', 'bre', 'kume', 'stila'] },
          { type: 'build', ru: 'Слово должно совпадать с ситуацией.', sr: 'Reč treba da odgovara situaciji.', extra: ['bre', 'kume'] },
          { type: 'transform', sr: 'Bre, hajde!', ru: 'Эй, давай!', instruction: 'Скажите нейтрально-делово', options: ['Izvolite, počnimo.', 'Bre, sada!', 'Kume, hajde!', 'Bre bre bre!'], answer: 0 },
        ],
      },
      {
        id: 's8u1l12',
        titleRu: 'Тренировка: норма или вариант?',
        titleSr: 'Vežba: norma ili varijanta?',
        insight:
          'Проверка чутья: двойное отрицание — норма, «nego što» — норма, «izvinite» — вежливость, «uopšte» — разговорное усиление. Различайте «можно» (норма) и «уместно» (регистр).',
        exercises: [
          { type: 'choice', prompt: 'Что НОРМА?', promptLang: 'ru', options: ['Nikad ničega ne radim.', 'Nikad ništa radim.', 'Nikad radim ništa.', 'Ništa ne radim nikad?'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi normu: «On je jači ___ što mislim.»', promptLang: 'sr', options: ['nego', 'od', 'što ne', 'kao'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nikad ne', ru: 'норма (согл. отриц.)' },
            { sr: 'nego što', ru: 'норма (сравн.)' },
            { sr: 'izvinjavam se', ru: 'письменная вежливость' },
            { sr: 'uopšte', ru: 'разговорное усиление' },
            { sr: 'istina je ta', ru: 'тавтология' },
          ] },
          { type: 'blank', ru: 'Извините (незнакомцу) за ожидание.', before: '', after: ' na čekanju.', answer: 'Izvinite', options: ['Izvinite', 'Izvini', 'Opsuj', 'Bre'] },
          { type: 'build', ru: 'Я вообще не понимаю (эмоционально, разг.).', sr: 'Ne razumem uopšte.', extra: ['nikad', 'ništa'] },
          { type: 'transform', sr: 'On je brži od vetra.', ru: 'Он быстрее ветра.', instruction: 'Добавьте «чем ты думаешь» правильной связкой', options: ['On je brži nego što misliš.', 'On je brži od misliš.', 'On brži što misliš.', 'On je brži nego misliš.'], answer: 0 },
        ],
      },
      {
        id: 's8u1l13',
        titleRu: 'Обзор: культура речи',
        titleSr: 'Pregled: kultura govora',
        insight:
          'Итог темы: норма — путеводитель, а не тюрьма; двойное отрицание — норма; гиперкоррекция опаснее ошибки; калька убивает; вежливость — степени (izvini → izvinite → izvinjavam se). Культура речи — это уважение к слушателю.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'norma', ru: 'норма' },
            { sr: 'dvostruka negacija', ru: 'двойное отрицание' },
            { sr: 'hiperkorekcija', ru: 'гиперкоррекция' },
            { sr: 'izvinite', ru: 'извините' },
            { sr: 'tautologija', ru: 'тавтология' },
            { sr: 'uopšte', ru: 'вообще' },
            { sr: 'kalk', ru: 'калька' },
          ] },
          { type: 'choice', prompt: 'Что является ошибкой?', promptLang: 'ru', options: ['Brže što misliš.', 'Nikad ne dolazi.', 'Izvinite.', 'Učestvovati u.'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi nајvežlije: «___ na čekanju.»', promptLang: 'sr', options: ['Izvinjavam se', 'Izvini', 'Opsuj', 'Hvala'], answer: 0 },
          { type: 'blank', ru: 'Гиперкоррекция — «исправление» верного.', before: '', after: ' je «ispravljanje» tačnog.', answer: 'Hiperkorekcija', options: ['Hiperkorekcija', 'Tautologija', 'Norma', 'Kalk'] },
          { type: 'build', ru: 'Я никогда ничего не забуду.', sr: 'Nikad ničega neću zaboraviti.', extra: ['uvek', 'sve'] },
          { type: 'transform', sr: 'Greška je.', ru: 'Это ошибка.', instruction: 'Смягчите поправку вежливо', options: ['Čini mi se da je greška.', 'Greška je, tačno!', 'To je velika greška.', 'Nikad nije greška.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's8u2',
    titleRu: 'Живая речь и дискурс',
    titleSr: 'Živi govor i diskurs',
    icon: 'MessagesSquare',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Дискурс: речь между людьми',
        paragraphs: [
          'Разговор — не монолог попеременно, а совместная работа: открыть («Izvinite, da li...»), удержать («tačno», «jаsam», «razumem te»), передать слово («a ti?»), закрыть («Drago mi je bilo»). Эти реплики-мосты называются diskursne reciće.',
          'Сербская разговорная норма терпелива к вставкам: «samo sekund», «čekaj», «ajde objasni» — но перебивать начинают с «izvinite».',
        ],
        examples: [
          { sr: 'Izvinite, samo sekund...', ru: 'Извините, секундочку...' },
          { sr: 'A ti šta misliš?', ru: 'А ты что думаешь?' },
          { sr: 'Drago mi je bilo.', ru: 'Было приятно (завершение).' },
        ],
      },
      {
        heading: 'Слушание вслух',
        paragraphs: [
          'Сербский слушатель «светится» подтверждениями: «da», «aha», «mmm», «tačno», «jes», «razumem». Молчание в сербском разговоре — знак недовольства или невнимания, а не вежливости.',
          'Переспрос: «Da li sam dobro razumeo?» — «Правильно ли я понял?». Вариант попроще: «Jesi li rekao da...?» — «Ты сказал, что...?».',
        ],
        examples: [
          { sr: 'Da li sam dobro razumeo?', ru: 'Правильно ли я понял?' },
          { sr: 'Aha, tačno.', ru: 'Ага, точно.' },
          { sr: 'Jesi li rekao da dolaziš?', ru: 'Ты сказал, что придёшь?' },
        ],
      },
    ],
    lessons: [
      {
        id: 's8u2l14',
        titleRu: 'Открыть разговор',
        titleSr: 'Otvoriti razgovor',
        insight:
          'Универсальный ключ: «Izvinite, da li...» (извините, не... ли) + вопрос. Он работает на улице, в офисе, в гостях. Мягче — «Mogu li da pitam...» (могу ли спросить). Прямой вопрос без смягчения нейтрален только среди друзей.',
        exercises: [
          { type: 'choice', prompt: 'Извините, вы не подскажете, где вокзал?', promptLang: 'ru', options: ['Izvinite, da li znate gde je stanica?', 'Gde stanica, brzo!', 'Reci mi stanicu.', 'Stanica je tamo.'], answer: 0 },
          { type: 'choice', prompt: 'Mogu li da pitam nešto?', promptLang: 'sr', options: ['Могу ли я кое-что спросить?', 'Я обязан спросить.', 'Спрошу позже.', 'Ничего не спрашивай.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'izvinite, da li', ru: 'извините, не... ли' },
            { sr: 'mogu li da pitam', ru: 'могу ли спросить' },
            { sr: 'dobar dan', ru: 'добрый день' },
            { sr: 'izvinjavam se, ali', ru: 'прошу прощения, но' },
            { sr: 'samo da pitam', ru: 'только спросить' },
          ] },
          { type: 'blank', ru: 'Извините, который час?', before: '', after: ', koliko je sati?', answer: 'Izvinite', options: ['Izvinite', 'Bre', 'Hajde', 'Kume'] },
          { type: 'build', ru: 'Могу ли спросить: как тебя зовут?', sr: 'Mogu li da pitam: kako se zoveš?', extra: ['moraš', 'reci'] },
          { type: 'transform', sr: 'Gde je stanica?', ru: 'Где вокзал?', instruction: 'Смягчите начало вежливым «Извините, не подскажете»', options: ['Izvinite, da li znate gde je stanica?', 'Reci mi stanicu!', 'Gde, brate, stanica?', 'Stanica je gde?'], answer: 0 },
        ],
      },
      {
        id: 's8u2l15',
        titleRu: 'Передать слово',
        titleSr: 'Predati reč',
        insight:
          '«A ti?» — короткий мост. Развёрнутый: «A šta ti misliš?», «Kako se ti osećaš?». В кругу передают: «Ajde, ti si na redu» — «давай, твоя очередь». Сербский разговор любит равномерное участие.',
        exercises: [
          { type: 'choice', prompt: 'А ты что думаешь?', promptLang: 'ru', options: ['A šta ti misliš?', 'Šta misliš sam?', 'Misliš li ti?', 'Ti misliš što?'], answer: 0 },
          { type: 'choice', prompt: 'Ajde, ti si na redu.', promptLang: 'sr', options: ['Давай, ты на очереди.', 'Иди, ты красный.', 'Хватит, ты устал.', 'Ты в ряду.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'a ti?', ru: 'а ты?' },
            { sr: 'a šta ti misliš', ru: 'а ты что думаешь' },
            { sr: 'ti si na redu', ru: 'ты на очереди' },
            { sr: 'tvoj red', ru: 'твоя очередь' },
            { sr: 'kako se osećaš', ru: 'как ты себя чувствуешь' },
          ] },
          { type: 'blank', ru: 'Твоя очередь говорить.', before: '', after: ' je da govoriš.', answer: 'Tvoj', options: ['Tvoj', 'Red', 'A', 'Izvolite'] },
          { type: 'build', ru: 'А ты как себя чувствуешь?', sr: 'A ti kako se osećaš?', extra: ['misliš', 'govoriš'] },
          { type: 'choice', prompt: 'Как НЕ передать слово собеседнику?', promptLang: 'ru', options: ['Ćuti, slušaj me.', 'A ti?', 'A šta ti misliš?', 'Ajde, ti si na redu.'], answer: 0 },
        ],
      },
      {
        id: 's8u2l16',
        titleRu: 'Слушание вслух',
        titleSr: 'Slušanje naglas',
        insight:
          '«Aha», «jes» (сокр. od jeste), «tačno», «razumem te» — топливо разговора. Их отсутствие серб воспринимает как холод. Это не вежливость-формальность, а кооперация: говорящий видит, что его везут, а не бросили.',
        exercises: [
          { type: 'choice', prompt: 'Короткое подтверждение «да-слышу» в сербском разговоре:', promptLang: 'ru', options: ['aha', 'bre', 'kume', 'uopšte'], answer: 0 },
          { type: 'choice', prompt: 'Jes, tačno tako.', promptLang: 'sr', options: ['Да-да, именно так.', 'Нет, не так.', 'Кто так сказал?', 'Есть точно так.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'aha', ru: 'ага' },
            { sr: 'jes', ru: 'да-слышу (сокр.)' },
            { sr: 'tačno', ru: 'точно' },
            { sr: 'razumem te', ru: 'понимаю тебя' },
            { sr: 'naravno', ru: 'конечно' },
          ] },
          { type: 'blank', ru: '— Приеду в семь. — Да-да, хорошо.', before: '— Dolazim u sedam. — ', after: ', dobro.', answer: 'Jes', options: ['Jes', 'Bre', 'Uopšte', 'Kume'] },
          { type: 'build', ru: 'Понимаю тебя, продолжай.', sr: 'Razumem te, nastavi.', extra: ['bre', 'ćuti'] },
          { type: 'choice', prompt: 'Что означает молчание в сербском разговоре чаще всего?', promptLang: 'ru', options: ['Недовольство или невнимание', 'Вежливое слушание', 'Согласие', 'Усталость от радости'], answer: 0 },
        ],
      },
      {
        id: 's8u2l17',
        titleRu: 'Реакции: удивление и сочувствие',
        titleSr: 'Reakcije',
        insight:
          'Сочувствие: «Jao!», «Joj, žao mi je!», «Bože moj!». Удивление: «Ma, zar stvarno?!», «Ne mogu da verujem!». Эти реакции обязательны — холодное молчание ранит сильнее, чем несогласие.',
        exercises: [
          { type: 'choice', prompt: 'Не могу поверить!', promptLang: 'ru', options: ['Ne mogu da verujem!', 'Ne razumem te.', 'Ne mogu ići.', 'Verujem ti.'], answer: 0 },
          { type: 'choice', prompt: 'Jao, to je užasno!', promptLang: 'sr', options: ['Ой, это ужасно!', 'Ура, это отлично!', 'Тихо, это страшно.', 'Ужас, это ой.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ne mogu da verujem', ru: 'не могу поверить' },
            { sr: 'jao', ru: 'ой (сочувствие)' },
            { sr: 'bože moj', ru: 'боже мой' },
            { sr: 'ma, zar stvarno', ru: 'да неужели' },
            { sr: 'tužno je to', ru: 'это печально' },
          ] },
          { type: 'blank', ru: 'Боже мой, что случилось?!', before: '', after: ', šta se desilo?!', answer: 'Bože moj', options: ['Bože moj', 'Jes', 'Tačno', 'Hajde'] },
          { type: 'build', ru: 'Да неужели?! И что он сказал?', sr: 'Ma, zar stvarno?! I šta je rekao?', extra: ['bre', 'hvala'] },
          { type: 'transform', sr: 'To je loša vest.', ru: 'Это плохая новость.', instruction: 'Отреагируйте сочувствием: «Ой, как жаль!»', options: ['Joj, kako žao!', 'Jes, vest!', 'Odlična vest!', 'Tačno tako!'], answer: 0 },
        ],
      },
      {
        id: 's8u2l18',
        titleRu: 'Уточнить понимание',
        titleSr: 'Utvrдiti razumevanje',
        insight:
          '«Da li sam dobro razumeo?» — золотая фраза. Она одновременно показывает внимание и даёт шанс исправить ошибку без конфликта. Короткая версия: «Znači...?» — «То есть...?» с пересказом сути.',
        exercises: [
          { type: 'choice', prompt: 'Правильно ли я понял: встреча в семь?', promptLang: 'ru', options: ['Da li sam dobro razumeo: sastanak je u sedam?', 'Jesi li rekao sedam?', 'Zašto sedam?', 'Ne razumem ništa.'], answer: 0 },
          { type: 'choice', prompt: 'Znači, dolaziš sutra?', promptLang: 'sr', options: ['То есть ты придёшь завтра?', 'Потому что ты придёшь.', 'Знай, что придёшь.', 'Ты сказал завтра?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'da li sam dobro razumeo', ru: 'правильно ли я понял' },
            { sr: 'znači', ru: 'то есть (уточнение)' },
            { sr: 'u smislu', ru: 'в смысле' },
            { sr: 'tačno tako', ru: 'именно так' },
            { sr: 'na koji način', ru: 'каким образом' },
          ] },
          { type: 'blank', ru: 'То есть, ты согласен?', before: '', after: ', slažeš se?', answer: 'Znači', options: ['Znači', 'Jer', 'Iako', 'Bre'] },
          { type: 'build', ru: 'Правильно ли я понял: ты уезжаешь?', sr: 'Da li sam dobro razumeo: odlaziš?', extra: ['pitaš', 'govoriš'] },
          { type: 'transform', sr: 'Dolazim sutra.', ru: 'Я приду завтра.', instruction: 'Уточните: «То есть, ты придёшь завтра?»', options: ['Znači, dolaziš sutra?', 'Zašto dolaziš sutra?', 'Jer dolaziš sutra?', 'Ne dolaziš sutra.'], answer: 0 },
        ],
      },
      {
        id: 's8u2l19',
        titleRu: 'Вежливый переспрос',
        titleSr: 'Ljubazno ponavljanje',
        insight:
          'Не расслышали: «Izvinite, nisam čuo. Možete li da ponovite?» — «Извините, не расслышал. Можете повторить?». Не «Šta?!» — это грубо. «Kako ste rekli?» — «Как вы сказали?» — нейтральная альтернатива.',
        exercises: [
          { type: 'choice', prompt: 'Извините, не расслышал. Повторите, пожалуйста.', promptLang: 'ru', options: ['Izvinite, nisam čuo. Možete li da ponovite?', 'Šta si rekao?', 'Ne čujem te uopšte.', 'Ponovi, bre!'], answer: 0 },
          { type: 'choice', prompt: 'Kako ste rekli?', promptLang: 'sr', options: ['Как вы сказали? (переспрос)', 'Зачем вы сказали?', 'Вы уже говорили.', 'Как вас зовут?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nisam čuo', ru: 'не расслышал' },
            { sr: 'možete li da ponovite', ru: 'можете повторить' },
            { sr: 'kako ste rekli', ru: 'как вы сказали' },
            { sr: 'još jednom', ru: 'ещё раз' },
            { sr: 'sporo, molim', ru: 'медленнее, пожалуйста' },
          ] },
          { type: 'blank', ru: 'Медленнее, пожалуйста.', before: '', after: ', molim.', answer: 'Sporije', options: ['Sporije', 'Brže', 'Glasnije', 'Tiše'] },
          { type: 'build', ru: 'Извините, можете повторить ещё раз?', sr: 'Izvinite, možete li da ponovite još jednom?', extra: ['šta', 'bre'] },
          { type: 'transform', sr: 'Šta si rekao?', ru: 'Что ты сказал?', instruction: 'Сделайте вежливый переспрос', options: ['Kako si rekao?', 'Šta, šta?!', 'Ništa ne čujem, bre!', 'Govori glasnije!'], answer: 0 },
        ],
      },
      {
        id: 's8u2l20',
        titleRu: 'Завершить разговор',
        titleSr: 'Završiti razgovor',
        insight:
          'Сербское завершение тепло: «Bilo je lepo» (было приятно), «Vidimo se» (увидимся), «Ćujemo se» (услышимся — по телефону). Деловое: «Hvala na razgovoru» — «спасибо за разговор». Резкое «doviđenja» без предварительного подведения — холодновато.',
        exercises: [
          { type: 'choice', prompt: 'Было приятно поболтать!', promptLang: 'ru', options: ['Bilo je lepo popričati!', 'Vidimo se sutra!', 'Ćujemo se!', 'Hvala na pomoći!'], answer: 0 },
          { type: 'choice', prompt: 'Ćujemo se.', promptLang: 'sr', options: ['Услышимся (прощание по телефону).', 'Мы слышим.', 'Увидимся глазами.', 'Слушай меня.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bilo je lepo', ru: 'было приятно' },
            { sr: 'vidimo se', ru: 'увидимся' },
            { sr: 'ćujemo se', ru: 'услышимся' },
            { sr: 'hvala na razgovoru', ru: 'спасибо за разговор' },
            { sr: 'prijatno', ru: 'всего хорошего (прощаясь)' },
          ] },
          { type: 'blank', ru: 'Спасибо за разговор!', before: 'Hvala na ', after: '!', answer: 'razgovoru', options: ['razgovoru', 'pomoći', 'sastanku', 'razgovor'] },
          { type: 'build', ru: 'Услышимся завтра!', sr: 'Ćujemo se sutra!', extra: ['vidimo', 'čujemo'] },
          { type: 'transform', sr: 'Doviđenja.', ru: 'До свидания.', instruction: 'Скажите теплее: «Было приятно!»', options: ['Bilo je lepo!', 'Doviđenja, hladno.', 'Vidimo se, šta je.', 'Hvala na ničemu.'], answer: 0 },
        ],
      },
      {
        id: 's8u2l21',
        titleRu: 'Уступка в споре',
        titleSr: 'Ustupak u sporu',
        insight:
          '«Dobro, imaš poentu» — «ладно, в твоих словах есть смысл». «Možda i imaš pravo» — «может, и прав». Уступка не поражение: она открывает путь к сделке. «Neka bude po tvom» — «будь по-твоему» (с миром или с досадой — интонация решает).',
        exercises: [
          { type: 'choice', prompt: 'Ладно, в этом ты прав.', promptLang: 'ru', options: ['Dobro, u tome imaš pravo.', 'Imaš pravo uvek!', 'Ne, nikad nemaš pravo.', 'U pravu si, ali ja никad.'], answer: 0 },
          { type: 'choice', prompt: 'Možda i imaš poentu.', promptLang: 'sr', options: ['Может, и есть смысл в твоих словах.', 'У тебя точка.', 'Может, и ты прав навсегда.', 'Имеешь точку сейчас.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'imaš poentu', ru: 'в твоих словах есть смысл' },
            { sr: 'možda i imaš pravo', ru: 'может, и прав' },
            { sr: 'neka bude po tvom', ru: 'будь по-твоему' },
            { sr: 'pristajem', ru: 'соглашаюсь' },
            { sr: 'dobro, neka', ru: 'ладно, пусть' },
          ] },
          { type: 'blank', ru: 'Соглашаюсь, но с одним условием.', before: '', after: ', ali pod jednim uslovom.', answer: 'Pristajem', options: ['Pristajem', 'Prestajem', 'Slažem', 'Govorim'] },
          { type: 'build', ru: 'Ладно, пусть будет так.', sr: 'Dobro, neka bude tako.', extra: ['nikad', 'možda'] },
          { type: 'transform', sr: 'Ne slažem se.', ru: 'Не согласен.', instruction: 'Сделайте уступку: «Ладно, может, и прав»', options: ['Dobro, možda i imaš pravo.', 'Uvek se slažem!', 'Nikad se ne slažem.', 'Pravo je samo moje.'], answer: 0 },
        ],
      },
      {
        id: 's8u2l22',
        titleRu: 'Перебить вежливо',
        titleSr: 'Prekinuti ljubazno',
        insight:
          'Перебивать можно, но с «izvinite»: «Izvinite, samo sekund...» или «Dozvolite da prekinem» — «позвольте перебить». Без смягчения перебой — оскорбление. В споре допустимо «samo da dodam» — «только добавлю».',
        exercises: [
          { type: 'choice', prompt: 'Извините, секундочку…', promptLang: 'ru', options: ['Izvinite, samo sekund...', 'Ćuti, slušaj!', 'Prestani!', 'Šta je sad?'], answer: 0 },
          { type: 'choice', prompt: 'Dozvolite da prekinem.', promptLang: 'sr', options: ['Позвольте перебить.', 'Запрещаю прерывать.', 'Дозвольте молчать.', 'Перебейте, пожалуйста.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'samo sekund', ru: 'секундочку' },
            { sr: 'dozvolite da prekinem', ru: 'позвольте перебить' },
            { sr: 'samo da dodam', ru: 'только добавлю' },
            { sr: 'izvinite na prekidanju', ru: 'извините за перебой' },
            { sr: 'dopustite mi', ru: 'позвольте мне' },
          ] },
          { type: 'blank', ru: 'Только добавлю одну вещь.', before: '', after: ' da dodam jednu stvar.', answer: 'Samo', options: ['Samo', 'Ćuti', 'Prestani', 'Znači'] },
          { type: 'build', ru: 'Извините, что перебиваю.', sr: 'Izvinite što prekidam.', extra: ['dozvolite', 'hvala'] },
          { type: 'transform', sr: 'Ćuti!', ru: 'Молчи!', instruction: 'Сделайте вежливый перебой: «Позвольте перебить»', options: ['Dozvolite da prekinem.', 'Ćuti odmah!', 'Samo sekund, bre!', 'Prestani sad!'], answer: 0 },
        ],
      },
      {
        id: 's8u2l23',
        titleRu: 'Телефонный этикет',
        titleSr: 'Telefonski etiket',
        insight:
          'Ответ: «Halo» или «Izvolite?». Представляются: «Ovde Milan» — «это Милан» (не «ja sam Milan»). Конец: «Ćujemo se» / «Prijatno». Не знают номер? «Izvinite, pogrešan broj» — «извините, ошиблись номером».',
        exercises: [
          { type: 'choice', prompt: 'Это Милан (по телефону).', promptLang: 'ru', options: ['Ovde Milan.', 'Ja sam Milan.', 'Ovde je ja Milan.', 'Milan ovde sam.'], answer: 0 },
          { type: 'choice', prompt: 'Izvinite, pogrešan broj.', promptLang: 'sr', options: ['Извините, ошиблись номером.', 'Неверный счёт.', 'Простите, какой номер?', 'Число неправильное.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'halo', ru: 'алло' },
            { sr: 'ovde Milan', ru: 'это Милан (на тел.)' },
            { sr: 'pogrešan broj', ru: 'не тот номер' },
            { sr: 'ćujemo se', ru: 'услышимся' },
            { sr: 'prijatno', ru: 'всего доброго' },
          ] },
          { type: 'blank', ru: 'Алло, это Анна.', before: '', after: ', ovde je Ana.', answer: 'Halo', options: ['Halo', 'Hvala', 'Znači', 'Bre'] },
          { type: 'build', ru: 'Извините, вы ошиблись номером.', sr: 'Izvinite, pogrešili ste broj.', extra: ['tačno', 'broj je tačan'] },
          { type: 'transform', sr: 'Do viđenja.', ru: 'До свидания.', instruction: 'Завершите телефонный разговор по-сербски', options: ['Ćujemo se. Prijatno!', 'Vidimo se u gradu!', 'Doviđenja je grad!', 'Prijatno jutro!'], answer: 0 },
        ],
      },
      {
        id: 's8u2l24',
        titleRu: 'Пересказ чужих слов',
        titleSr: 'Prepričavanje',
        insight:
          'Пересказ строится косвенной речью: «On je rekao da...» + сдвиг времени (će → bi / perfekt). «Prema njegovim rečima» — «по его словам». «Navodno» — если не уверены. Хороший пересказ — это точность + оговорка о источнике.',
        exercises: [
          { type: 'choice', prompt: 'Он сказал, что придёт.', promptLang: 'ru', options: ['Rekao je da će doći.', 'Rekao je da dolazi juče.', 'On rekao doći.', 'Reći će da je došao.'], answer: 0 },
          { type: 'choice', prompt: 'Prema njenim rečima, sve je gotovo.', promptLang: 'sr', options: ['По её словам, всё готово.', 'Она передала слова.', 'Слова у неё готовы.', 'Она говорит только слова.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'prema rečima', ru: 'по словам' },
            { sr: 'navodno', ru: 'якобы' },
            { sr: 'prepričati', ru: 'пересказать' },
            { sr: 'citirati', ru: 'цитировать' },
            { sr: 'tačan citat', ru: 'точная цитата' },
          ] },
          { type: 'blank', ru: 'Перескажи мне его слова.', before: '', after: ' mi njegove reči.', answer: 'Prepričaj', options: ['Prepričaj', 'Prestani', 'Ponovi', 'Prevedi'] },
          { type: 'build', ru: 'По его словам, никто не пришёл.', sr: 'Prema njegovim rečima, niko nije došao.', extra: ['navodno', 'sve je'] },
          { type: 'transform', sr: 'On rekao: «Doći ću sutra».', ru: 'Он сказал: «Приду завтра».', instruction: 'Перескажите косвенной речью', options: ['Rekao je da će doći sutra.', 'Rekao je: doći sutra.', 'Kaže da je došao sutra.', 'Reći će da dolazi.'], answer: 0 },
        ],
      },
      {
        id: 's8u2l25',
        titleRu: 'Тренировка: вести диалог',
        titleSr: 'Vežba: voditi dijalog',
        insight:
          'Полный цикл: открыть (izvinite, da li) → слушать (aha, razumem) → уточнить (znači...?) → уступить/спорить (možda i imaš pravo) → закрыть (bilo je lepo). Пройдите его в любом магазине Белграда.',
        exercises: [
          { type: 'transform', sr: 'Gde je periferija?', ru: 'Где окраина?', instruction: 'Вежливо откройте: «Извините, не подскажете…»', options: ['Izvinite, da li znate gde je periferija?', 'Reci gde periferija!', 'Periferija gde, bre?', 'Gde je, šta je?'], answer: 0 },
          { type: 'transform', sr: 'Sastanak je u pet.', ru: 'Совещание в пять.', instruction: 'Уточните: «То есть, в пять?»', options: ['Znači, u pet?', 'Jer u pet?', 'Zašto u pet?', 'U pet bre!'], answer: 0 },
          { type: 'choice', prompt: 'Как завершить дружеский звонок?', promptLang: 'ru', options: ['Ćujemo se!', 'Doviđenja, hladno.', 'Ćuti sada.', 'Pogrešan broj.'], answer: 0 },
          { type: 'blank', ru: 'Позвольте перебить.', before: '', after: ' da prekinem.', answer: 'Dozvolite', options: ['Dozvolite', 'Ćuti', 'Šta', 'Hvala'] },
          { type: 'match', pairs: [
            { sr: 'izvinite, da li', ru: 'открыть разговор' },
            { sr: 'aha, razumem', ru: 'слушать вслух' },
            { sr: 'znači', ru: 'уточнить' },
            { sr: 'dozvolite da prekinem', ru: 'перебить вежливо' },
            { sr: 'bilo je lepo', ru: 'завершить тепло' },
          ] },
          { type: 'build', ru: 'А ты что думаешь по этому поводу?', sr: 'A šta ti misliš o tome?', extra: ['govoriš', 'znači'] },
        ],
      },
      {
        id: 's8u2l26',
        titleRu: 'Обзор: живая речь',
        titleSr: 'Pregled: živi govor',
        insight:
          'Итог темы: разговор — кооперация. Открываем смягчением, слушаем вслух, уточняем «znači», перебиваем «izvinite», закрываем тепло. Сербский разговор ценит участие выше молчаливой вежливости.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'izvinite, da li', ru: 'извините, не... ли' },
            { sr: 'aha', ru: 'ага (слушаю)' },
            { sr: 'znači', ru: 'то есть' },
            { sr: 'samo sekund', ru: 'секундочку' },
            { sr: 'ćujemo se', ru: 'услышимся' },
            { sr: 'ovde Milan', ru: 'это Милан' },
            { sr: 'imaš poentu', ru: 'в твоих словах есть смысл' },
          ] },
          { type: 'choice', prompt: 'Что говорят, перебивая вежливо?', promptLang: 'ru', options: ['Dozvolite da prekinem.', 'Ćuti!', 'Šta je sad?', 'Prestani!'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi završetak telefonskog razgovora:', promptLang: 'sr', options: ['Ćujemo se. Prijatno!', 'Vidimo se očima!', 'Doviđenja je broj!', 'Halo, pogrešno!'], answer: 0 },
          { type: 'blank', ru: 'То есть, ты согласен?', before: '', after: ', slažeš se?', answer: 'Znači', options: ['Znači', 'Aha', 'Jer', 'Ćujemo'] },
          { type: 'build', ru: 'Извините, не расслышал. Повторите?', sr: 'Izvinite, nisam čuo. Ponovite?', extra: ['šta', 'bre'] },
          { type: 'transform', sr: 'Doviđenja.', ru: 'До свидания.', instruction: 'Скажите теплее после приятной встречи', options: ['Bilo je lepo. Vidimo se!', 'Doviđenja je bilo.', 'Ćujemo se broj.', 'Prijatno, pogrešno!'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's8u3',
    titleRu: 'Язык и мир',
    titleSr: 'Jezik i svet',
    icon: 'Globe',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Слова хранят историю',
        paragraphs: [
          'Сербский словарь — архив: slava (свет — семейный праздник святого-покровителя), kafana (турецкое qahvehane — кофейня, ставшая таверной), hajduk (венгерский hajdú — вольный воин), merak (арабское marrāk — наслаждение).',
          'Эти слова не переводятся дословно — они переносят культурный код. C1 — знать не только «что», но и «почему так называют».',
        ],
        examples: [
          { sr: 'slava', ru: 'слава — семейный праздник' },
          { sr: 'kafana', ru: 'кафана (традиционная таверна)' },
          { sr: 'hajduk', ru: 'гайдук — вольный воин' },
        ],
      },
      {
        heading: 'Карта языка',
        paragraphs: [
          'Сербский звучит по-разному: Шумадия (центр) — классическая ekavica; Воеводина — свежий городской сленг Нови-Сада; юг — тёплые интонации; ijekavica — культурный мост к соседям.',
          'Прозвища (nadimci) — национальная черта: «Ciga», «Bata», «Žika». Обращение по прозвищу — норма дружбы.',
        ],
        examples: [
          { sr: 'Šumadija', ru: 'Шумадия — «лесная земля»' },
          { sr: 'Vojvodina', ru: 'Воеводина' },
          { sr: 'nadimak', ru: 'прозвище' },
        ],
      },
    ],
    lessons: [
      {
        id: 's8u3l27',
        titleRu: 'Культурные коды: slava',
        titleSr: 'Slava',
        insight:
          'Slava — от slava «слава»: семейный праздник небесного покровителя рода, внесённый ЮНЕСКО в список нематериального наследия. «Slava ti!» — «слава тебе!», «Krsna slava!» — праздничное приветствие. Это то, чего нет у соседей: чисто сербский код.',
        exercises: [
          { type: 'choice', prompt: 'Что такое slava?', promptLang: 'ru', options: ['Семейный праздник святого-покровителя', 'Праздник урожая', 'Национальный танец', 'Военный парад'], answer: 0 },
          { type: 'choice', prompt: 'Krsna slava!', promptLang: 'sr', options: ['С праздником (slava)!', 'Красная слава!', 'Христос славит!', 'Спасибо, слава!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'slava', ru: 'слава; семейный праздник' },
            { sr: 'krsna slava', ru: 'праздничное приветствие' },
            { sr: 'zaštitnik', ru: 'покровитель' },
            { sr: 'porodični praznik', ru: 'семейный праздник' },
            { sr: 'česnica', ru: 'обрядовый хлеб' },
          ] },
          { type: 'blank', ru: 'Покровитель семьи.', before: 'Porodični ', after: '.', answer: 'zaštitnik', options: ['zaštitnik', 'praznik', 'nadimak', 'hajduk'] },
          { type: 'build', ru: 'Слава тебе!', sr: 'Slava ti!', extra: ['krsna', 'hvala'] },
          { type: 'choice', prompt: 'Что говорят в день slava?', promptLang: 'ru', options: ['Krsna slava!', 'Sretan put!', 'Dobro jutro!', 'Vidimo se!'], answer: 0 },
        ],
      },
      {
        id: 's8u3l28',
        titleRu: 'Кафана и гостеприимство',
        titleSr: 'Kafana i gostoprimstvo',
        insight:
          '«Kafana» — из турецкого (кофейня), но стала сердцем сербской культуры: там едят, поют, спорят о политике. «Domaća kafa» — «домашний кофе» (по-турецки). Ракия (rakija) — фруктовая водка-обязательность: šljivovica (сливовая), kajsija (абрикосовая).',
        exercises: [
          { type: 'choice', prompt: 'Кафана — это…', promptLang: 'ru', options: ['традиционная таверна', 'кофейня быстрого питания', 'булочная', 'пекарня'], answer: 0 },
          { type: 'choice', prompt: 'Šljivovica.', promptLang: 'sr', options: ['сливовая ракия', 'абрикосовая ракия', 'вишнёвый сок', 'сливовый чай'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kafana', ru: 'кафана (таверна)' },
            { sr: 'rakija', ru: 'ракия (фруктовая)' },
            { sr: 'šljivovica', ru: 'сливовица' },
            { sr: 'domaća kafa', ru: 'домашний кофе' },
            { sr: 'gostoprimstvo', ru: 'гостеприимство' },
          ] },
          { type: 'blank', ru: 'Гостеприимство — сербская традиция.', before: '', after: ' je srpska tradicija.', answer: 'Gostoprimstvo', options: ['Gostoprimstvo', 'Kafana', 'Rakija', 'Slava'] },
          { type: 'build', ru: 'Угощайся ракией!', sr: 'Posluži se rakijom!', extra: ['kafa', 'hleb'] },
          { type: 'transform', sr: 'Hvala.', ru: 'Спасибо (отказываясь).', instruction: 'Добавьте вежливый отказ: «не могу, спасибо»', options: ['Ne mogu, hvala.', 'Mogu, hvala.', 'Hvala, mogu.', 'Ne, hvala, ne mogu, hvala.'], answer: 0 },
        ],
      },
      {
        id: 's8u3l29',
        titleRu: 'Историзмы: hajduk i družina',
        titleSr: 'Istorizmi',
        insight:
          '«Hajduk» (гайдук) — из венгерского hajdú: вольный воин, борец с турками. «Krajina» (край) — пограничье воинов-граничаров. Эти слова до сих пор живут в фамилиях (Hajduković, Krajnov) и топонимах — язык хранит карту сопротивления.',
        exercises: [
          { type: 'choice', prompt: 'Hajduk — это…', promptLang: 'ru', options: ['вольный воин, борец с турками', 'торговец', 'монах', 'певец'], answer: 0 },
          { type: 'choice', prompt: 'Krajina znači granica.', promptLang: 'sr', options: ['Крайна значит «граница».', 'Крайна — это край света.', 'Крайна значит «страна».', 'Граница значит «край».'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'hajduk', ru: 'гайдук (вольный воин)' },
            { sr: 'krajina', ru: 'край, пограничье' },
            { sr: 'družina', ru: 'дружина' },
            { sr: 'otpor', ru: 'сопротивление' },
            { sr: 'Vitezovi', ru: 'рыцари' },
          ] },
          { type: 'blank', ru: 'Дружина гайдуков.', before: '', after: ' hajduka.', answer: 'Družina', options: ['Družina', 'Krajina', 'Slava', 'Rakija'] },
          { type: 'build', ru: 'Язык хранит историю сопротивления.', sr: 'Jezik čuva istoriju otpora.', extra: ['gubi', 'topi'] },
          { type: 'minimal-pair', ru: 'пограничье, воинское «край»', options: ['krajina', 'krajolik'], answer: 0 },
        ],
      },
      {
        id: 's8u3l30',
        titleRu: 'Карта языка',
        titleSr: 'Karta jezika',
        insight:
          'Сербский мультистандартен: ekavica (Сербия), ijekavica (соседи); городской новосадский (Vojvodina) — самый «лёгкий» акцент; шумадийский — классика. «Istočno od raja» — «к востоку от рая» (кино Кустурицы): юг = тепло и медленная речь.',
        exercises: [
          { type: 'choice', prompt: 'Самый «лёгкий» городской акцент:', promptLang: 'ru', options: ['novosadski', 'crnogorski', 'dijalekatski', 'starogradski'], answer: 0 },
          { type: 'choice', prompt: 'Vojvodina je severna pokrajina.', promptLang: 'sr', options: ['Воеводина — северная область.', 'Воеводина — южная страна.', 'Воеводина — столица.', 'Воеводина несётся.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'Vojvodina', ru: 'Воеводина (север)' },
            { sr: 'Šumadija', ru: 'Шумадия (центр)' },
            { sr: 'akcenat', ru: 'акцент' },
            { sr: 'govor', ru: 'речь, говор' },
            { sr: 'multistandardni', ru: 'мультистандартный' },
          ] },
          { type: 'blank', ru: 'У сербского несколько стандартов.', before: 'Srpski je ', after: ' jezik.', answer: 'multistandardni', options: ['multistandardni', 'jedan', 'akcenat', 'govor'] },
          { type: 'build', ru: 'Говор Воеводины мягкий.', sr: 'Govor Vojvodine je mekan.', extra: ['akcenat', 'kratak'] },
          { type: 'choice', prompt: '«Ijekavica» встречается…', promptLang: 'ru', options: ['у сербов в регионе и у соседей', 'только в Шумадии', 'только в Нови-Саде', 'нигде'], answer: 0 },
        ],
      },
      {
        id: 's8u3l31',
        titleRu: 'Имя и прозвище',
        titleSr: 'Ime i nadimak',
        insight:
          'Сербское именование: ime (имя) + prezime (фамилия, от pred «перед» + ime? нет — prezime «фамилия»). Nadimak (прозвище, от nad «над» + ime «имя» — «над-имя»!) — вторая кожа. «Žika», «Bata», «Ciga» — прозвища живут дольше паспортов.',
        exercises: [
          { type: 'choice', prompt: 'Прозвище', promptLang: 'ru', options: ['nadimak', 'prezime', 'ime', 'akcenat'], answer: 0 },
          { type: 'choice', prompt: 'Nadimak — bukvalno «nad-ime».', promptLang: 'sr', options: ['Надимок — буквально «над-имя».', 'Надимок — над именем горы.', 'Имя поверх презимени.', 'Презимя над именем.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ime', ru: 'имя' },
            { sr: 'prezime', ru: 'фамилия' },
            { sr: 'nadimak', ru: 'прозвище' },
            { sr: 'potpis', ru: 'подпись' },
            { sr: 'nadimci', ru: 'прозвища' },
          ] },
          { type: 'blank', ru: 'Моё прозвище — Жика.', before: 'Moj ', after: ' je Žika.', answer: 'nadimak', options: ['nadimak', 'prezime', 'ime', 'potpis'] },
          { type: 'morpheme-build', ru: 'прозвище (над-имя)', morphemes: ['nad', 'imak'], extra: ['ime', 'prez'], word: 'nadimak' },
          { type: 'build', ru: 'Все зовут меня Бата.', sr: 'Svi me zovu Bata.', extra: ['prezime', 'potpis'] },
        ],
      },
      {
        id: 's8u3l32',
        titleRu: 'Кухня как словарь',
        titleSr: 'Kuhinja kao rečnik',
        insight:
          'Ћевапи (ćevapi) — от persidskogo kebab; ajvar — от турецкого havyar («икра» → овощная икра!); sarma — от тур. sarmak («заворачивать»); burek — от тур. börek. Кухня Балкан — словарь империй: каждое блюдо несёт штамп истории.',
        exercises: [
          { type: 'choice', prompt: 'Ajvar — это…', promptLang: 'ru', options: ['овощная «икра» (перечная)', 'мясной пирог', 'сливовая ракия', 'сладость'], answer: 0 },
          { type: 'choice', prompt: 'Ćevapi dolaze od kebaba.', promptLang: 'sr', options: ['Ћевапи происходят от кебаба.', 'Ћевапи — это кебаб.', 'Кебаб ушёл от ћевапi.', 'Ћевапи не едят.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ćevapi', ru: 'ћевапи (от кебаба)' },
            { sr: 'ajvar', ru: 'айвар (от havyar)' },
            { sr: 'sarma', ru: 'сарма (голубцы)' },
            { sr: 'burek', ru: 'бурек' },
            { sr: 'kuhinja', ru: 'кухня' },
          ] },
          { type: 'blank', ru: 'Сарма — моё любимое блюдо.', before: '', after: ' je moje omiljeno jelo.', answer: 'Sarma', options: ['Sarma', 'Kuhinja', 'Burek', 'Rakija'] },
          { type: 'build', ru: 'Бурек с мясом, пожалуйста.', sr: 'Burek sa mesom, molim.', extra: ['bez', 'slatko'] },
          { type: 'minimal-pair', ru: 'овощная «икра» (перечная)', options: ['ajvar', 'džabar'], answer: 0 },
        ],
      },
      {
        id: 's8u3l33',
        titleRu: 'Праздничный календарь',
        titleSr: 'Praznični kalendar',
        insight:
          'Božić (Рождество, от božič? — нет, от bog «бог») — главный праздник; Usrks (Пасха) — весеннее воскресенье; Đurđevdan (Юрьев день, 6 мая) — из песни «Đurđevdan» Горана Бреговича. «Srećan Božić!» — «счастливого Рождества!».',
        exercises: [
          { type: 'choice', prompt: 'Рождество (сербское)', promptLang: 'ru', options: ['Božić', 'Uskrs', 'Slava', 'Đurđevdan'], answer: 0 },
          { type: 'choice', prompt: 'Srećan Božić!', promptLang: 'sr', options: ['Счастливого Рождества!', 'Счастливого пути!', 'Светлой славы!', 'Доброго утра!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'Božić', ru: 'Рождество' },
            { sr: 'Uskrs', ru: 'Пасха' },
            { sr: 'Đurđevdan', ru: 'Юрьев день' },
            { sr: 'Nova godina', ru: 'Новый год' },
            { sr: 'praznik', ru: 'праздник' },
          ] },
          { type: 'blank', ru: 'Пасха — весенний праздник.', before: '', after: ' je prolećni praznik.', answer: 'Uskrs', options: ['Uskrs', 'Božić', 'Nova godina', 'Slava'] },
          { type: 'build', ru: 'Счастливого Рождества и Нового года!', sr: 'Srećan Božić i Nova godina!', extra: ['Uskrs', 'proleće'] },
          { type: 'choice', prompt: 'Что говорят на Пасху?', promptLang: 'ru', options: ['Hristos voskrese!', 'Srećan Božić!', 'Krsna slava!', 'Dobar dan!'], answer: 0 },
        ],
      },
      {
        id: 's8u3l34',
        titleRu: 'Музыка и слова',
        titleSr: 'Muzika i reči',
        insight:
          '«Sevdah» — боснийская тоска в песне (от арабского sawda «чёрная [желчь]»); «turbo-folk» — спорный гибрид техно и фольклора; «narodna muzika» — народная. «Pevač» (певец), «pevačica» (певица). Серб говорит «pevati», хорват — «pjevati»: иjekавица в глаголе.',
        exercises: [
          { type: 'choice', prompt: 'Sevdah — это…', promptLang: 'ru', options: ['боснийская лирическая тоска', 'быстрый танец', 'военный марш', 'детская песня'], answer: 0 },
          { type: 'choice', prompt: 'Pevačica.', promptLang: 'sr', options: ['певица', 'певец', 'песня', 'пение'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sevdah', ru: 'севдах (тоска в песне)' },
            { sr: 'turbo-folk', ru: 'турбо-фолк' },
            { sr: 'narodna muzika', ru: 'народная музыка' },
            { sr: 'pevač / pevačica', ru: 'певец / певица' },
            { sr: 'pesma / pjesma', ru: 'песня (эк./иjek.)' },
          ] },
          { type: 'blank', ru: 'Песня (на ijekavica)', before: '', after: ' (na ijekavici).', answer: 'Pjesma', options: ['Pjesma', 'Pesma', 'Pevačica', 'Sevdah'] },
          { type: 'build', ru: 'Народная музика популярна.', sr: 'Narodna muzika je popularna.', extra: ['sevdah', 'tuga'] },
          { type: 'minimal-pair', ru: 'певица (ж.р. суффикс -ica)', options: ['pevačica', 'pevač'], answer: 0 },
        ],
      },
      {
        id: 's8u3l35',
        titleRu: 'Городские коды',
        titleSr: 'Gradski kodovi',
        insight:
          '«Beograđanin» — белградец; «Zemunac» — житель Земуна; «Vračarac» — житель Врачара. Сербские горожане носят топонимы как фамилии-гордость. «Splav» — плавучий ресторан на Саве и Дунае — код белградской ночи.',
        exercises: [
          { type: 'choice', prompt: 'Белградец', promptLang: 'ru', options: ['Beograđanin', 'Zemunac', 'Vračarac', 'Novosađanin'], answer: 0 },
          { type: 'choice', prompt: 'Splav je plutajući restoran.', promptLang: 'sr', options: ['Сплав — плавучий ресторан.', 'Сплав — паром.', 'Сплав — мост.', 'Сплав тонет.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'Beograđanin', ru: 'белградец' },
            { sr: 'Zemunac', ru: 'житель Земуна' },
            { sr: 'splav', ru: 'плавучий ресторан' },
            { sr: 'gradski kod', ru: 'городской код' },
            { sr: 'toponim', ru: 'топоним' },
          ] },
          { type: 'blank', ru: 'Житель Врачара (район Белграда).', before: '', after: ' (beogradski kraj).', answer: 'Vračarac', options: ['Vračarac', 'Beograđanin', 'Splav', 'Zemun'] },
          { type: 'build', ru: 'Сплавы стоят на Саве.', sr: 'Splavovi stoje na Savi.', extra: ['mostovi', 'kuće'] },
          { type: 'choice', prompt: '«Zemun» — это…', promptLang: 'ru', options: ['район Белграда у Дуная', 'столица Воеводины', 'гор в Шумадии', 'остров на Дрине'], answer: 0 },
        ],
      },
      {
        id: 's8u3l36',
        titleRu: 'Жесты и невербалика',
        titleSr: 'Pokreti i neverbalika',
        insight:
          'Сербские жесты — отдельный словарь: кивок «горизонтальный» = «не знаю»; щелчок пальцами = «быстрее/давай»; пощёчина воздуха (брисание) = «плевать/мне всё равно». Оскорбительно: показать ладонь у лба («лунатик»).',
        exercises: [
          { type: 'choice', prompt: 'Горизонтальный кивок головой в Сербии означает…', promptLang: 'ru', options: ['«не знаю / может быть»', 'твёрдое «да»', 'твёрдое «нет»', 'приветствие'], answer: 0 },
          { type: 'choice', prompt: 'Brisanje je uvredljivo.', promptLang: 'sr', options: ['«Брисание» (воздушная пощёчина) оскорбительно.', 'Бритьё — обязательно.', 'Бридж — оскорбление.', 'Блины оскорбляют.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'klimanje', ru: 'кивок' },
            { sr: 'odbijanje glavom', ru: 'отказ головой' },
            { sr: 'brisаnje', ru: '«брисание» (всё равно)' },
            { sr: 'znak rukom', ru: 'жест рукой' },
            { sr: 'neverbalika', ru: 'невербалика' },
          ] },
          { type: 'blank', ru: 'Жест рукой — быстрее!', before: 'Znak rukom — ', after: '!', answer: 'brže', options: ['brže', 'sporije', 'tiše', 'doviđenja'] },
          { type: 'build', ru: 'Невербалика тоже язык.', sr: 'Neverbalika je takođe jezik.', extra: ['nije', 'samo'] },
          { type: 'choice', prompt: 'Что ОСКОРБИТЕЛЬНО в Сербии?', promptLang: 'ru', options: ['Показать ладонь у лба.', 'Кивнуть вертикально.', 'Улыбнуться.', 'Сказать «hvala».'], answer: 0 },
        ],
      },
      {
        id: 's8u3l37',
        titleRu: 'Тренировка: культурные коды',
        titleSr: 'Vežba: kulturni kodovi',
        insight:
          'Проверка: slava — семейный праздник; kafana — таверна; nadimak — «над-имя»; ajvar — от «икры»; Đurđevdan — 6 мая. Эти слова открывают двери, которые не открывает грамматика.',
        exercises: [
          { type: 'choice', prompt: '«Krsna slava!» — когда говорят?', promptLang: 'ru', options: ['В день семейного праздника slava', 'На Новый год', 'При встрече в кафане', 'На Пасху'], answer: 0 },
          { type: 'choice', prompt: 'Nadimak — bukvalno?', promptLang: 'sr', options: ['«над-имя» (прозвище)', '«длинное имя»', '«первое имя»', '«имя отца»'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'slava', ru: 'семейный праздник' },
            { sr: 'kafana', ru: 'таверна' },
            { sr: 'ajvar', ru: 'айвар (от havyar)' },
            { sr: 'splav', ru: 'плавучий ресторан' },
            { sr: 'sevdah', ru: 'тоска в песне' },
          ] },
          { type: 'blank', ru: 'Позволь, я угощу ракией.', before: '', after: ', ja častim rakijom.', answer: 'Izvolite', options: ['Izvolite', 'Bre', 'Hvala', 'Znači'] },
          { type: 'build', ru: 'Прозвище живёт дольше паспорта.', sr: 'Nadimak živi duže od pasoša.', extra: ['ime', 'prezime'] },
          { type: 'transform', sr: 'Ćevapi su dobri.', ru: 'Ћевапи хорошие.', instruction: 'Добавьте культурный код: «с гриля, как всегда в кафане»', options: ['Ćevapi sa roštilja, kao uvek u kafani.', 'Ćevapi su loši u kafani.', 'Ćevapi nisu za kafanu.', 'Roštilj je loš.'], answer: 0 },
        ],
      },
      {
        id: 's8u3l38',
        titleRu: 'Региональная лексика',
        titleSr: 'Regionalna leksika',
        insight:
          'Слово может менять смысл по карте: «kroasan» (круассан) в Нови-Саде — любая сладкая булка; «čarape» везде — носки, но «škarpine» на юге — домашние тапки; «komšija» (сосед, тур.) — везде, но «kum» — крестный/кум — глубже дружбы. Словарь = география.',
        exercises: [
          { type: 'choice', prompt: '«Komšija» — это…', promptLang: 'ru', options: ['сосед', 'кум', 'продавец', 'гость'], answer: 0 },
          { type: 'choice', prompt: 'Kum je duže od prijatelja.', promptLang: 'sr', options: ['Кум — дольше друга (крепче связь).', 'Кум длиннее друга.', 'Друг — кум навсегда.', 'Кум старше друга.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'komšija', ru: 'сосед' },
            { sr: 'kum', ru: 'крестный, кум' },
            { sr: 'kroasan', ru: 'сладкая булка (Нови-Сад)' },
            { sr: 'čarape', ru: 'носки' },
            { sr: 'geografija', ru: 'география' },
          ] },
          { type: 'blank', ru: 'Кум — не просто друг.', before: '', after: ' nije samo prijatelj.', answer: 'Kum', options: ['Kum', 'Komšija', 'Nadimak', 'Splav'] },
          { type: 'build', ru: 'Словарь — это география.', sr: 'Rečnik je geografija.', extra: ['istorija', 'matematika'] },
          { type: 'choice', prompt: 'Где «kroasan» = любая сладкая булка?', promptLang: 'ru', options: ['u Novom Sadu', 'u Beogradu', 'na jugu', 'svugde'], answer: 0 },
        ],
      },
      {
        id: 's8u3l39',
        titleRu: 'Обзор: язык и мир',
        titleSr: 'Pregled: jezik i svet',
        insight:
          'Итог темы: слова — носители кода. Slava, kafana, nadimak, ajvar, splav, sevdah — это не словарный запас, а ключи. Знайте «почему», а не только «что».',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'slava', ru: 'слава — праздник' },
            { sr: 'nadimak', ru: 'прозвище' },
            { sr: 'hajduk', ru: 'гайдук' },
            { sr: 'ajvar', ru: 'айвар' },
            { sr: 'splav', ru: 'сплав' },
            { sr: 'Božić', ru: 'Рождество' },
            { sr: 'kum', ru: 'кум' },
          ] },
          { type: 'choice', prompt: 'Что НЕ сербский культурный код?', promptLang: 'ru', options: ['sudoku', 'slava', 'splav', 'sevdah'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi tačno: «___ je plutajući restoran.»', promptLang: 'sr', options: ['Splav', 'Kafana', 'Burek', 'Kum'], answer: 0 },
          { type: 'blank', ru: 'Белградец — это…', before: '', after: '.', answer: 'Beograđanin', options: ['Beograđanin', 'Zemunac', 'Kum', 'Hajduk'] },
          { type: 'build', ru: 'С праздником (slava)!', sr: 'Krsna slava!', extra: ['Božić', 'Uskrs'] },
          { type: 'transform', sr: 'On se zove Milan.', ru: 'Его зовут Милан.', instruction: 'Добавьте прозвище: «но все зовут его Бата»', options: ['Ali svi ga zovu Bata.', 'Ali njegovo ime je Bata.', 'Svi prezivaju Bata.', 'On se ne zove.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's8u4',
    titleRu: 'Беглость C1',
    titleSr: 'Beglost C1',
    icon: 'Trophy',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Что значит «бегло»',
        paragraphs: [
          'Беглость (beglost, от begati «бежать» — речь «бежит») — это скорость + точность + гибкость. C1 говорит, не выбирая слово минуту; перефразирует, если не вспомнил; чувствует регистр без подсказки.',
          'Тренировка: пересказ (prepričavanje), синонимические ряды, «свободные» диалоги без опоры, решение проблемы словами.',
        ],
        examples: [
          { sr: 'Reč mu teče.', ru: 'Речь его течёт (беглая).' },
          { sr: 'Kako da kažem...', ru: 'Как бы это сказать...' },
          { sr: 'Drugim rečima...', ru: 'Иначе говоря...' },
        ],
      },
      {
        heading: 'Стратегии C1',
        paragraphs: [
          'Не вспомнил слово — обойди: «ono... kako se zove» + описание. Не понял — попроси перефразировать: «Možete li drugačije da kažete?». Не согласен — выскажись мягко: «Razumem, ali...».',
          'Эти стратегии важнее словаря: они держат разговор живым при любых пробелах.',
        ],
        examples: [
          { sr: 'Kako se to zove...', ru: 'Как это называется...' },
          { sr: 'Možete li drugačije?', ru: 'Можете иначе?' },
          { sr: 'Razumem, ali...', ru: 'Понимаю, но...' },
        ],
      },
    ],
    lessons: [
      {
        id: 's8u4l40',
        titleRu: 'Что такое беглость',
        titleSr: 'Šta je beglost',
        insight:
          '«Beglost» — от begati «бежать»: речь, которая бежит сама. Она строится на автоматизмах: приветствие, связки, реакции. Автоматизм рождается из повторения — поэтому финальный модуль целиком практика.',
        exercises: [
          { type: 'choice', prompt: '«Beglost» буквально связано с…', promptLang: 'ru', options: ['бегом (речь «бежит»)', 'горой', 'книгой', 'сном'], answer: 0 },
          { type: 'choice', prompt: 'Reč mu teče.', promptLang: 'sr', options: ['Его речь течёт (беглая).', 'Он течёт рекой.', 'Слово побежало.', 'Речь его украли.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'beglost', ru: 'беглость' },
            { sr: 'teći', ru: 'течь' },
            { sr: 'brzina', ru: 'скорость' },
            { sr: 'tačnost', ru: 'точность' },
            { sr: 'fleksibilnost', ru: 'гибкость' },
          ] },
          { type: 'blank', ru: 'Беглость = скорость + точность.', before: '', after: ' = brzina + tačnost.', answer: 'Beglost', options: ['Beglost', 'Tečnost', 'Brzina', 'Tuga'] },
          { type: 'build', ru: 'Его речь бежит без остановки.', sr: 'Njegova reč teče bez zaustavljanja.', extra: ['stoji', 'spava'] },
          { type: 'choice', prompt: 'Что НЕ часть беглости?', promptLang: 'ru', options: ['знание редких диалектизмов', 'скорость', 'точность', 'гибкость'], answer: 0 },
        ],
      },
      {
        id: 's8u4l41',
        titleRu: 'Скорость: синонимические ряды',
        titleSr: 'Brzina: sinonimi',
        insight:
          'Беглый говорящий видит слово в ряду: lep — divan — sjajan — vrhunski — odličan. Как и в русском, синонимы расставлены по регистрам: от нейтрального до восторженного. Тренируйте ряды, а не отдельные слова.',
        exercises: [
          { type: 'choice', prompt: 'Самое нейтральное «хороший»:', promptLang: 'ru', options: ['dobar', 'sjajan', 'vrhunski', 'odličan'], answer: 0 },
          { type: 'choice', prompt: 'Sjajan je film.', promptLang: 'sr', options: ['Фильм блестящий (восторг).', 'Фильм нейтрально хорош.', 'Фильм плохой.', 'Фильм старый.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'lep — divan', ru: 'красивый — чудесный' },
            { sr: 'dobar — odličan', ru: 'хороший — отличный' },
            { sr: 'sjajan — vrhunski', ru: 'блестящий — первоклассный' },
            { sr: 'loš — užasan', ru: 'плохой — ужасный' },
            { sr: 'taman — savršen', ru: 'как раз — совершенный' },
          ] },
          { type: 'blank', ru: 'Это просто чудесно!', before: 'To je prosto ', after: '!', answer: 'divno', options: ['divno', 'dobro', 'loše', 'užasno'] },
          { type: 'transform', sr: 'Dobar je.', ru: 'Он хороший.', instruction: 'Усильте по ряду: «Он отличный»', options: ['Odličan je.', 'Loš je.', 'Dobar je dobar.', 'On je dobar loš.'], answer: 0 },
          { type: 'build', ru: 'Восторг: блестяще, первоклассно!', sr: 'Sjajno, vrhunski!', extra: ['loše', 'užasno'] },
        ],
      },
      {
        id: 's8u4l42',
        titleRu: 'Точность: выбрать слово',
        titleSr: 'Tačnost: izabrati reč',
        insight:
          'C1 отличает близкие слова: «smaran» (скучный в разговоре) ≠ «dosadan» (скучный нейтрально);«strašno» (страшно/ужасно усиление) ≠ «strahovito». Контекст решает: «smaran tip» — грубовато, «dosadan sastan» — нейтрально.',
        exercises: [
          { type: 'choice', prompt: 'Скучный сосед (нейтрально):', promptLang: 'ru', options: ['dosadan komšija', 'smaran komšija', 'užasan komšija', 'vrhunski komšija'], answer: 0 },
          { type: 'choice', prompt: 'Ovaj sastanak je smaran.', promptLang: 'sr', options: ['Это совещание — зануда (разг.).', 'Совещание опасно.', 'Совещание первоклассное.', 'Совещание нейтрально скучное.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dosadan', ru: 'скучный (нейтр.)' },
            { sr: 'smaran', ru: 'скучный (разг. груб.)' },
            { sr: 'strašan', ru: 'страшный / ужасный (усил.)' },
            { sr: 'strahovit', ru: 'страшный (книжн. усил.)' },
            { sr: 'dosada', ru: 'скука' },
          ] },
          { type: 'blank', ru: 'Какая скука!', before: 'Kakva ', after: '!', answer: 'dosada', options: ['dosada', 'radost', 'tuga', 'strah'] },
          { type: 'build', ru: 'Этот тип невыносим (разг.).', sr: 'Ovaj tip je smaran.', extra: ['dosadan', 'divan'] },
          { type: 'transform', sr: 'Sastanak je dosadan.', ru: 'Совещание скучное.', instruction: 'Скажите грубовато-разговорно', options: ['Sastanak je smaran.', 'Sastanak je divan.', 'Sastanak je strahovit.', 'Sastanak je vrhunski.'], answer: 0 },
        ],
      },
      {
        id: 's8u4l43',
        titleRu: 'Пересказ текста',
        titleSr: 'Prepričavanje teksta',
        insight:
          'Пересказ = суть + своими словами. Схема: ko → šta → gde → zašto → kako se završilo. Вводные: «Ukratko, radi se o...» («коротко, речь о...»), «Suština je...» («суть в том...»). Не цитируйте — пересказывайте.',
        exercises: [
          { type: 'choice', prompt: '«Коротко, речь идёт о…»', promptLang: 'ru', options: ['Ukratko, radi se o...', 'Uopšte, reč je...', 'Tacno, ide se...', 'Jednostavno, govori...'], answer: 0 },
          { type: 'choice', prompt: 'Suština je u detaljima.', promptLang: 'sr', options: ['Суть — в деталях.', 'Скука — в деталях.', 'Суть детализирует.', 'Детали суть.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ukratko, radi se o', ru: 'коротко, речь о' },
            { sr: 'suština', ru: 'суть' },
            { sr: 'ko — šta — gde', ru: 'кто — что — где' },
            { sr: 'kako se završilo', ru: 'как закончилось' },
            { sr: 'svojim rečima', ru: 'своими словами' },
          ] },
          { type: 'blank', ru: 'Перескажи своими словами.', before: '', after: ' svojim rečima.', answer: 'Prepričaj', options: ['Prepričaj', 'Prevedi', 'Citiraj', 'Pročitaj'] },
          { type: 'build', ru: 'Кто, что, где — вот основа пересказа.', sr: 'Ko, šta, gde — to je osnova prepričavanja.', extra: ['zašto', 'nikad'] },
          { type: 'transform', sr: 'On je rekao da je lepo.', ru: 'Он сказал, что хорошо.', instruction: 'Перескажите без «он сказал»: «Коротко: хорошо»', options: ['Ukratko: lepo je.', 'On je rekao tačno.', 'Citiraj lepo!', 'Reč je o lepom.'], answer: 0 },
        ],
      },
      {
        id: 's8u4l44',
        titleRu: 'Диалог: в кафане',
        titleSr: 'Dijalog: u kafani',
        insight:
          'Сценарий кафаны: «Izvolite?» — «Что будете?»; «Donesi mi...» — «Принеси мне...» (свой), «Donesite mi...» (вежл.); «Račun, molim» — «Счёт, пожалуйста»; «Uživajte!» — «Приятного аппетита!». «Živeli!» — «Ваше здоровье!» (букв. «жили!»).',
        exercises: [
          { type: 'choice', prompt: 'Ваше здоровье! (тост)', promptLang: 'ru', options: ['Živeli!', 'Uživajte!', 'Izvolite!', 'Račun!'], answer: 0 },
          { type: 'choice', prompt: 'Račun, molim.', promptLang: 'sr', options: ['Счёт, пожалуйста.', 'Расчёт, спасибо.', 'Считаю, молю.', 'Рецепт, пожалуйста.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'živeli', ru: 'ваше здоровье' },
            { sr: 'uživajte', ru: 'приятного аппетита' },
            { sr: 'račun, molim', ru: 'счёт, пожалуйста' },
            { sr: 'donesi mi', ru: 'принеси мне (своему)' },
            { sr: 'donesite mi', ru: 'принесите мне (вежл.)' },
          ] },
          { type: 'blank', ru: 'Приятного аппетита!', before: '', after: '!', answer: 'Uživajte', options: ['Uživajte', 'Živeli', 'Račun', 'Izvolite'] },
          { type: 'build', ru: 'Официант, счёт, пожалуйста!', sr: 'Konobar, račun, molim!', extra: ['kuvar', 'hladno'] },
          { type: 'transform', sr: 'Daj mi vodu.', ru: 'Дай мне воды (своему).', instruction: 'Скажите вежливо официанту', options: ['Donesite mi vodu, molim.', 'Daj mi vodu, brate!', 'Voda, molim te!', 'Donesi mi vodu!'], answer: 0 },
        ],
      },
      {
        id: 's8u4l45',
        titleRu: 'Диалог: в гостях',
        titleSr: 'Dijalog: u gostima',
        insight:
          '«Ulazak» в дом: «Dobar dan, izvolite!» — «Добрый день, проходите!»; снимите обувь? — «Obuća ostaje ovde» (обувь остаётся здесь). Угощение: «Uzmi, nemoj se stideti» — «Бери, не стесняйся». Комплимент хозяйке: «Sve je divno!» — обязателен.',
        exercises: [
          { type: 'choice', prompt: 'Проходите (в дом)!', promptLang: 'ru', options: ['Izvolite!', 'Uživajte!', 'Živeli!', 'Račun!'], answer: 0 },
          { type: 'choice', prompt: 'Uzmi, nemoj se stideti.', promptLang: 'sr', options: ['Бери, не стесняйся.', 'Возьми, стыдись.', 'Купи, не бойся.', 'Уходи, не стой.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'izvolite', ru: 'проходите' },
            { sr: 'nemoj se stideti', ru: 'не стесняйся' },
            { sr: 'sve je divno', ru: 'всё чудесно (комплимент)' },
            { sr: 'osećaj se kao kod kuće', ru: 'чувствуй себя как дома' },
            { sr: 'hvala na gostoprimstvu', ru: 'спасибо за гостеприимство' },
          ] },
          { type: 'blank', ru: 'Чувствуй себя как дома.', before: 'Osećaj se kao ', after: '.', answer: 'kod kuće', options: ['kod kuće', 'u kuću', 'kod kuću', 'u kuće'] },
          { type: 'build', ru: 'Спасибо за гостеприимство!', sr: 'Hvala na gostoprimstvu!', extra: ['račun', 'kafana'] },
          { type: 'transform', sr: 'Uzmi kolač.', ru: 'Возьми пирожное.', instruction: 'Добавьте «не стесняйся»', options: ['Uzmi, nemoj se stideti.', 'Uzmi, stidi se.', 'Nemoj uzimati.', 'Stidite se, kolач!'], answer: 0 },
        ],
      },
      {
        id: 's8u4l46',
        titleRu: 'Рассказ о себе: уровень C1',
        titleSr: 'Priča o sebi: C1',
        insight:
          'Каркас автобиографии: ko sam → odakle sam → čime se bavim → šta volim → kuda idem. C1 добавляет оценку: «Smatram da...», «Po meni...». Заканчивайте взглядом вперёд: «Nadam se da...» — «надеюсь, что...».',
        exercises: [
          { type: 'choice', prompt: '«Чем я занимаюсь» (по-русски) по-сербски:', promptLang: 'ru', options: ['Čime se bavim', 'Kuda idem', 'Odakle sam', 'Ko sam ja'], answer: 0 },
          { type: 'choice', prompt: 'Nadam se da ću uspeti.', promptLang: 'sr', options: ['Надеюсь, что у меня получится.', 'Я боюсь, что получится.', 'Знаю, что получилось.', 'Надеюсь на успех завтра.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ko sam', ru: 'кто я' },
            { sr: 'odakle sam', ru: 'откуда я' },
            { sr: 'čime se bavim', ru: 'чем занимаюсь' },
            { sr: 'šta volim', ru: 'что люблю' },
            { sr: 'kuda idem', ru: 'куда иду' },
          ] },
          { type: 'blank', ru: 'Откуда ты родом?', before: '', after: ' si? (Odakle...)', answer: 'Odakle', options: ['Odakle', 'Kuda', 'Ko', 'Čime'] },
          { type: 'build', ru: 'Я учу сербский, потому что люблю языки.', sr: 'Učim srpski jer volim jezike.', extra: ['učim', 'mrzim'] },
          { type: 'transform', sr: 'Volim jezike.', ru: 'Я люблю языки.', instruction: 'Добавьте мнение: «Считаю, что это важно»', options: ['Smatram da je to važno: volim jezike.', 'Volim jezike smatram.', 'Važno volim smatram.', 'Jezici smatraju mene.'], answer: 0 },
        ],
      },
      {
        id: 's8u4l47',
        titleRu: 'Описать ситуацию',
        titleSr: 'Opisati situaciju',
        insight:
          'Описание строится от общего к частному: «Na ulici je gužva» (на улице толпа) → «autobusi kasne» (автобусы опаздывают) → «ljudi se žale» (люди жалуются). Глаголы наблюдения: izgleda (выглядит), čini se (кажется), deluje (производит впечатление).',
        exercises: [
          { type: 'choice', prompt: 'На улице толпа ( jam ).', promptLang: 'ru', options: ['Na ulici je gužva.', 'Na ulici je tišina.', 'Ulica je prazna.', 'Ulica peva.'], answer: 0 },
          { type: 'choice', prompt: 'Situacija deluje ozbiljno.', promptLang: 'sr', options: ['Ситуация выглядит серьёзной.', 'Ситуация — серьёзная шутка.', 'Действие серьёзно.', 'Ситуация удалась.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'gužva', ru: 'толпа, пробка' },
            { sr: 'kasniti', ru: 'опаздывать' },
            { sr: 'žaliti se', ru: 'жаловаться' },
            { sr: 'delovati', ru: 'производить впечатление' },
            { sr: 'zbunjujuće', ru: 'сбивающе с толку' },
          ] },
          { type: 'blank', ru: 'Люди жалуются на задержку.', before: 'Ljudi se ', after: ' na kašnjenje.', answer: 'žale', options: ['žale', 'rade', 'gledaju', 'pevaju'] },
          { type: 'build', ru: 'Ситуация кажется запутанной.', sr: 'Situacija se čini zbunjujućom.', extra: ['jasno', 'jednostavno'] },
          { type: 'transform', sr: 'Na ulici je gužva.', ru: 'На улице толпа.', instruction: 'Добавьте деталь: «автобусы опаздывают»', options: ['Na ulici je gužva: autobusi kasne.', 'Na ulici je gužva jer autobusi idu.', 'Autobusi kasne bez gužve.', 'Gužva jede autobuse.'], answer: 0 },
        ],
      },
      {
        id: 's8u4l48',
        titleRu: 'Решить проблему словами',
        titleSr: 'Rešiti problem rečima',
        insight:
          'Алгоритм: priznati problem («Izgleda da imamo problem») → предложить («Predlažem da...») → договориться («Da li vam odgovara...?» — «Вас устроит...?»). C1 решает, не повышая голос: конструкции сmirivают обе стороны.',
        exercises: [
          { type: 'choice', prompt: 'Предлагаю подождать.', promptLang: 'ru', options: ['Predlažem da sačekamo.', 'Naređujem da čekate.', 'Čekaj ili kupi.', 'Predlog je čekanje?'], answer: 0 },
          { type: 'choice', prompt: 'Da li vam odgovara petak?', promptLang: 'sr', options: ['Вас устроит пятница?', 'Вы уходите в пятницу?', 'Пятница вам подарок?', 'Согласны ли вы с пятницей навсегда?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'imamo problem', ru: 'у нас проблема' },
            { sr: 'predlažem da', ru: 'предлагаю' },
            { sr: 'da li vam odgovara', ru: 'вас устроит' },
            { sr: 'možemo li da', ru: 'можем ли мы' },
            { sr: 'dogovoreno', ru: 'договорились' },
          ] },
          { type: 'blank', ru: 'Договорились!', before: '', after: '!', answer: 'Dogovoreno', options: ['Dogovoreno', 'Problem', 'Predlog', 'Gužva'] },
          { type: 'build', ru: 'Похоже, у нас проблема.', sr: 'Izgleda da imamo problem.', extra: ['nema', 'smo rešili'] },
          { type: 'transform', sr: 'Imamo problem.', ru: 'У нас проблема.', instruction: 'Смягчите: «Похоже, у нас проблема»', options: ['Izgleda da imamo problem.', 'Problem je ogroman!', 'Nema problema!', 'Imamo problem, hvala!'], answer: 0 },
        ],
      },
      {
        id: 's8u4l49',
        titleRu: 'Тренировка: всё вместе',
        titleSr: 'Vežba: sve zajedno',
        insight:
          'Финальная тренировка модуля: синонимы (sjajan), точность (dosadan/smaran), пересказ (ukratko), диалоги (kafana, gosti), проблемы (predlažem da). Если это даётся легко — вы на уровне C1.',
        exercises: [
          { type: 'transform', sr: 'Dobar je film.', ru: 'Фильм хороший.', instruction: 'Повысьте до «блестящий»', options: ['Sjajan je film.', 'Loš je film.', 'Dobar je dobar.', 'Film je smaran.'], answer: 0 },
          { type: 'transform', sr: 'On kaže da je lepo.', ru: 'Он говорит, что хорошо.', instruction: 'Перескажите: «Коротко: хорошо»', options: ['Ukratko: lepo je.', 'On kaže ukrali su lepo.', 'Citiraj lepo.', 'Reč je ukrala.'], answer: 0 },
          { type: 'choice', prompt: 'Вежливо попросите счёт:', promptLang: 'ru', options: ['Račun, molim.', 'Daj račun, brate!', 'Račun, bre!', 'Šta je račun?'], answer: 0 },
          { type: 'blank', ru: 'Предлагаю встретиться завтра.', before: '', after: ' da se vidimo sutra.', answer: 'Predlažem', options: ['Predlažem', 'Naređujem', 'Zaboravljam', 'Bojim'] },
          { type: 'match', pairs: [
            { sr: 'sjajan', ru: 'блестящий' },
            { sr: 'smaran', ru: 'зануда (разг.)' },
            { sr: 'ukratko', ru: 'коротко' },
            { sr: 'živeli', ru: 'ваше здоровье' },
            { sr: 'dogovoreno', ru: 'договорились' },
          ] },
          { type: 'build', ru: 'Ситуация кажется сложной, но мы решим её.', sr: 'Situacija se čini složenom, ali rešićemo je.', extra: ['jednostavno', 'zaboravićemo'] },
        ],
      },
      {
        id: 's8u4l50',
        titleRu: 'Итог: лексика курса',
        titleSr: 'Završetak: leksika kursa',
        insight:
          'Итоговый обзор лексики: оценка (sjajan, vrhunski), эмоции (tuga, svidati se), аргументация (stoga, međutim), гипотетика (bih, da sam), культура (slava, kafana). Эти слова — костяк свободного владения.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'sjajan', ru: 'блестящий' },
            { sr: 'tuga', ru: 'грусть' },
            { sr: 'stoga', ru: 'поэтому' },
            { sr: 'da sam znao', ru: 'знал бы я' },
            { sr: 'kafana', ru: 'кафана' },
            { sr: 'sviđa mi se', ru: 'мне нравится' },
            { sr: 'nadimak', ru: 'прозвище' },
          ] },
          { type: 'choice', prompt: '«Я бы не сказал» по-сербски:', promptLang: 'ru', options: ['Ne bih rekao', 'Ne rekoh', 'Rekao bih ne', 'Da sam rekao'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi vreli: «___ mi je ovaj grad» (нравится)', promptLang: 'sr', options: ['Sviđa', 'Smeta', 'Tuguje', 'Boji'], answer: 0 },
          { type: 'blank', ru: 'Если бы только время было!', before: '', after: ' samo vreme bilo!', answer: 'Kad bi', options: ['Kad bi', 'Da', 'Mora', 'Ako je'] },
          { type: 'build', ru: 'Считаю, что это первоклассно.', sr: 'Smatram da je vrhunski.', extra: ['užasno', 'loše'] },
          { type: 'minimal-pair', ru: 'поэтому (книжное)', options: ['stoga', 'sruga'], answer: 0 },
        ],
      },
      {
        id: 's8u4l51',
        titleRu: 'Итог: грамматика курса',
        titleSr: 'Završetak: gramatika kursa',
        insight:
          'Грамматический скелет C1: согласованное отрицание (nikad ne), косвенная речь (rekao je da će), кондиционал II (bih), da + perfekt (da sam), гиперкоррекционные ловушки (nego što). Проверьте себя последний раз.',
        exercises: [
          { type: 'choice', prompt: 'Норма: «Я никогда ничего не делал»', promptLang: 'ru', options: ['Nikad ničega nisam radio.', 'Nikad sam ništa radio.', 'Nisam nikad radio ništa?', 'Nikad radio ništa sam.'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi normu: «On je brži ___ što misliš.»', promptLang: 'sr', options: ['nego', 'od', 'što ne', 'kao'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nikad ne', ru: 'согласованное отрицание' },
            { sr: 'rekao je da će', ru: 'косвенная речь' },
            { sr: 'bih', ru: 'я бы' },
            { sr: 'da sam znao', ru: 'сожаление' },
            { sr: 'nego što', ru: 'чем (сравн.)' },
          ] },
          { type: 'blank', ru: 'Он сказал, что придёт.', before: 'Rekao je ', after: ' doći.', answer: 'da će', options: ['da će', 'da je došao', 'dolazi', 'bi'] },
          { type: 'build', ru: 'Знай я — давно бы ушёл.', sr: 'Da sam znao, davno bih otišao.', extra: ['idem', 'ću ići'] },
          { type: 'transform', sr: 'To je istina.', ru: 'Это правда.', instruction: 'Вежливо не согласьтесь: «Я бы не сказал»', options: ['Ne bih rekao da je to tačno.', 'Rekao bih ne tačno.', 'To nije nikad tačno!', 'Tačno je ne bih.'], answer: 0 },
        ],
      },
      {
        id: 's8u4l52',
        titleRu: 'Финал курса',
        titleSr: 'Finale kursa',
        insight:
          'Курс пройден: A0 → C1. Вы знаете фонетический код, падежную машину, систему видов и времен, клитики, стили, культуру речи и культурные коды. Дальше — только живая практика: čitanje, razgovor, pesme. Srećno!',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'srećno', ru: 'удачи / счастливо' },
            { sr: 'živeli', ru: 'ваше здоровье' },
            { sr: 'ukratko', ru: 'коротко' },
            { sr: 'svaka čast', ru: 'браво (каждая честь!)' },
            { sr: 'idemo dalje', ru: 'идём дальше' },
            { sr: 'priča se', ru: 'говорят (идёт разговор)' },
            { sr: 'ostaje na nama', ru: 'остаётся на нас' },
          ] },
          { type: 'choice', prompt: '«Браво!» (разг., букв. «каждая честь»)', promptLang: 'ru', options: ['Svaka čast!', 'Sva tuga!', 'Svaka reč!', 'Sve ti časti!'], answer: 0 },
          { type: 'choice', prompt: 'Srećno na putu!', promptLang: 'sr', options: ['Счастливого пути!', 'Удачной дороги с ракией!', 'Путь тебе в радость!', 'Счастье на дороге!'], answer: 0 },
          { type: 'blank', ru: 'Идём дальше!', before: '', after: '!', answer: 'Idemo dalje', options: ['Idemo dalje', 'Stojimo', 'Vraćamo', 'Zaboravljamo'] },
          { type: 'build', ru: 'Теперь всё остаётся на тебе.', sr: 'Sada sve ostaje na tebi.', extra: ['kursu', 'meni'] },
          { type: 'transform', sr: 'Završili smo.', ru: 'Мы закончили.', instruction: 'Скажите «Браво! Каждая честь!»', options: ['Svaka čast!', 'Sva tuga!', 'Sve je čast!', 'Čast je sva!'], answer: 0 },
        ],
      },
      {
        id: 's8u4l53',
        titleRu: 'Секретный урок: мат (понимать, но не говорить!)',
        titleSr: 'Psovke: razumeti, ne govoriti',
        hidden: true,
        insight:
          '⚠️ Предупреждение: этот урок — только для ПОНИМАНИЯ. Мат в Сербии (psovke, od psovati «проклинать») повсюду: на улице, в кино, среди друзей. «Jebote» для многих — просто запятая-усилитель, а не буквальное оскорбление. Но с незнакомыми, в деловой речи, с «Vi» — это табу и оскорбление. Правило C1: узнавайте мгновенно, не употребляйте никогда.',
        exercises: [
          { type: 'choice', prompt: '«Jebote» в разговоре чаще всего — это…', promptLang: 'ru', options: ['междометие-усилитель («чёрт возьми»), не буквальный смысл', 'буквальное оскорбление собеседника', 'приветствие', 'прощание'], answer: 0 },
          { type: 'choice', prompt: 'Dođavola!', promptLang: 'sr', options: ['Чёрт возьми! (мягкое)', 'Иди к чёрту! (букв.)', 'Привет, чёрт!', 'До свидания!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'jebote', ru: 'усилитель («чёрт»), грубо' },
            { sr: 'kurac — nema kurca', ru: '«член» → «ничего нет» (грубо)' },
            { sr: 'govno / sranje', ru: '«дерьмо» → «дрянь»' },
            { sr: 'pička', ru: 'крайне грубое о женщине (табу)' },
            { sr: 'dođavola / prokletstvo', ru: 'мягкие замены («чёрт»)' },
          ] },
          { type: 'blank', ru: '«Чёрт возьми, как холодно!» (мягко)', before: '', after: ', kako je hladno!', answer: 'Dođavola', options: ['Dođavola', 'Jebote', 'Pička', 'Kurac'] },
          { type: 'transform', sr: 'Jebote, hladno je!', ru: 'Чёрт, как холодно! (грубо)', instruction: 'Смягчите до вежливого «чёрт возьми»', options: ['Dođavola, hladno je!', 'Jebote, jebote!', 'Pička, hladno!', 'Kurac je hladno!'], answer: 0 },
          { type: 'choice', prompt: 'Где мат КАТЕГОРИЧЕСКИ недопустим?', promptLang: 'ru', options: ['В деловой речи и с незнакомыми людьми', 'Среди близких друзей за пивом', 'В раздражении на себя', 'В кино и песнях'], answer: 0 },
          { type: 'build', ru: 'Проклятие! Опять дождь.', sr: 'Prokletstvo! Opet kiša.', extra: ['jebote', 'slava'] },
        ],
      },
    ],
  },
];
