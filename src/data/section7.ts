import type { Theme } from '../types';

// Section 7 — Модуль 8 (B2→C1): «Абстракция и аргументация».
// Ось: мнение и степени уверенности, аргументация (тезис → аргумент →
// контраргумент → резюме), эмоции и коннотации, гипотетика (kondicional II).
// Идентификаторы уроков сохранены (s7u1l1..l52; старые s7u1l1..l36 совпадают).

export const section7Units: Theme[] = [
  {
    id: 's7u1',
    titleRu: 'Мнение и оценка',
    titleSr: 'Mišljenje i ocena',
    icon: 'ThumbsUp',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Мнение: от «po meni» до «smatram»',
        paragraphs: [
          'Сербский даёт шкалу от слабого предположения до твёрдой уверенности: možda (может быть) → verovatno (вероятно) → verujem da (полагаю) → smatram da (считаю) → znam da (знаю). Чем выше уверенность, тем прямее конструкция.',
          '«Smatram da...» — книжнее и сильнее, чем «mislim da...»: это позиция, которую готовы отстаивать. «Po meni / po mom mišljenju» — нейтральное «по-моему».',
        ],
        examples: [
          { sr: 'Možda će padati kiša.', ru: 'Может, будет дождь.' },
          { sr: 'Verovatno će padati kiša.', ru: 'Наверное, будет дождь.' },
          { sr: 'Smatram da je to greška.', ru: 'Считаю, что это ошибка.' },
        ],
      },
      {
        heading: 'Несогласие без конфликта',
        paragraphs: [
          'Прямое «ne slažem se» звучит резко. Сербская вежливая норма смягчает: «Ne bih rekao...» (я бы не сказал), «Nisam baš siguran...» (я не совсем уверен), «Razumem te, ali...» (понимаю, но).',
          'Частица baš усиливает («baš volim» — «очень люблю»), а в отрицании смягчает отказ: «baš ne znam» — «честно говоря, не знаю».',
        ],
        examples: [
          { sr: 'Ne bih rekao da je to tačno.', ru: 'Я бы не сказал, что это верно.' },
          { sr: 'Razumem te, ali...', ru: 'Понимаю тебя, но...' },
          { sr: 'Nisam baš siguran.', ru: 'Не совсем уверен.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's7u1l1',
        titleRu: 'Степени уверенности',
        titleSr: 'Stepeni izvesnosti',
        insight:
          'Сербская шкала уверенности совпадает с русской: možda → verovatno → verujem → sigurno. Но «verovatno» (от verovati «верить») чаще русского «вероятно» — это рабочее слово разговора, а не книжность.',
        exercises: [
          { type: 'choice', prompt: 'Может быть, завтра будет дождь.', promptLang: 'ru', options: ['Možda će sutra biti kiša.', 'Sigurno će sutra biti kiša.', 'Verujem da će sutra biti kiša.', 'Znam da će sutra biti kiša.'], answer: 0 },
          { type: 'choice', prompt: 'verovatno', promptLang: 'sr', options: ['вероятно, наверное', 'может быть', 'конечно', 'якобы'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'možda', ru: 'может быть' },
            { sr: 'verovatno', ru: 'вероятно' },
            { sr: 'verujem', ru: 'полагаю' },
            { sr: 'sigurno', ru: 'наверняка' },
            { sr: 'izvesno', ru: 'известно, точно' },
          ] },
          { type: 'blank', ru: '— Думаешь, он придёт? — Наверное.', before: '— Misliš da će doći? — ', after: '.', answer: 'Verovatno', options: ['Verovatno', 'Možda', 'Sigurno', 'Nipošto'] },
          { type: 'build', ru: 'Я полагаю, что это правда.', sr: 'Verujem da je to istina.', extra: ['sigurno', 'možda'] },
          { type: 'transform', sr: 'Biće kiša.', ru: 'Будет дождь.', instruction: 'Смягчите до предположения («наверное»)', options: ['Verovatno će biti kiše.', 'Sigurno će biti kiše.', 'Možda je kiša.', 'Znam da će biti kiše.'], answer: 0 },
        ],
      },
      {
        id: 's7u1l2',
        titleRu: 'Выражение мнения',
        titleSr: 'Izražavanje mišljenja',
        insight:
          '«Mislim da...» — нейтрально, «smatram da...» — взвешенная позиция, «po meni» — короткое «по-моему». Сербское «smatrati» (считать) восходит к тому же праславянскому корню, что и русское «смотреть»: смотреть на вещи определённым образом.',
        exercises: [
          { type: 'choice', prompt: 'По-моему, ты прав.', promptLang: 'ru', options: ['Po meni, u pravu si.', 'Mislim da si u meni.', 'Smatram po tebi.', 'Verujem te pravo.'], answer: 0 },
          { type: 'choice', prompt: 'Smatram da je to važno.', promptLang: 'sr', options: ['Считаю, что это важно.', 'Думаю о важном.', 'Знаю, что это важно.', 'Важно для меня.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mislim da', ru: 'думаю, что' },
            { sr: 'smatram da', ru: 'считаю, что' },
            { sr: 'po meni', ru: 'по-моему' },
            { sr: 'po mom mišljenju', ru: 'по моему мнению' },
            { sr: 'uveren sam', ru: 'я уверен' },
          ] },
          { type: 'blank', ru: 'Считаю, что это лучшее решение.', before: '', after: ' da je to najbolje rešenje.', answer: 'Smatram', options: ['Smatram', 'Mislim', 'Verujem', 'Znam'] },
          { type: 'build', ru: 'По моему мнению, книга лучше фильма.', sr: 'Po mom mišljenju, knjiga je bolja od filma.', extra: ['po', 'tebi'] },
          { type: 'transform', sr: 'Mislim da je dobar film.', ru: 'Думаю, что это хороший фильм.', instruction: 'Скажите твёрже: «Я уверен»', options: ['Uveren sam da je dobar film.', 'Možda je dobar film.', 'Sigurno ne znam.', 'Smatram po meni.'], answer: 0 },
        ],
      },
      {
        id: 's7u1l3',
        titleRu: 'Согласие и поддержка',
        titleSr: 'Slažem se',
        insight:
          '«Slažem se» — от глагола slažati «согласовывать, складывать»: мнения складываются. Разговорное «tačno!» («точно!») и «u pravu si» («ты прав») — самые частые реплики поддержки.',
        exercises: [
          { type: 'choice', prompt: 'Я согласен с тобой.', promptLang: 'ru', options: ['Slažem se s tobom.', 'Slažem te.', 'Verujem te.', 'Mislim te.'], answer: 0 },
          { type: 'choice', prompt: 'Tačno!', promptLang: 'sr', options: ['Точно! Именно!', 'Привет!', 'Конечно нет.', 'Часы.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'slažem se', ru: 'я согласен' },
            { sr: 'u pravu si', ru: 'ты прав' },
            { sr: 'tačno tako', ru: 'именно так' },
            { sr: 'i ja mislim tako', ru: 'я тоже так думаю' },
            { sr: 'naravno', ru: 'конечно' },
          ] },
          { type: 'blank', ru: '— Фильм отличный. — Именно!', before: '— Film je odličan. — ', after: '!', answer: 'Tačno', options: ['Tačno', 'Možda', 'Naravno ne', 'Zdravo'] },
          { type: 'build', ru: 'Ты прав, это непросто.', sr: 'U pravu si, to nije lako.', extra: ['si', 'jesmo'] },
          { type: 'transform', sr: 'Slažem se.', ru: 'Я согласен.', instruction: 'Скажите «и я тоже»', options: ['I ja se slažem.', 'Ja se slažem i.', 'Slažem se i ja takođe tebe.', 'Takođe sam ja.'], answer: 0 },
        ],
      },
      {
        id: 's7u1l4',
        titleRu: 'Мягкое несогласие',
        titleSr: 'Ne bih rekao',
        insight:
          '«Ne bih rekao» (букв. «не сказал бы») — сербский король вежливого несогласия. Косвенная речь + условное наклонение снимают остроту: вы спорите с утверждением, а не с человеком.',
        exercises: [
          { type: 'choice', prompt: 'Я бы не сказал, что это хорошая идея.', promptLang: 'ru', options: ['Ne bih rekao da je to dobra ideja.', 'Ne kažem da je to dobra ideja.', 'Rekao sam da nije dobra ideja.', 'Neću reći dobru ideju.'], answer: 0 },
          { type: 'choice', prompt: 'Ne slažem se baš.', promptLang: 'sr', options: ['Я не совсем согласен.', 'Я совсем не говорю.', 'Я согласен.', 'Я не слышу.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ne bih rekao', ru: 'я бы не сказал' },
            { sr: 'nisam baš siguran', ru: 'не совсем уверен' },
            { sr: 'razumem te, ali', ru: 'понимаю тебя, но' },
            { sr: 'ne slažem se baš', ru: 'не совсем согласен' },
            { sr: 'možda i jeste, ali', ru: 'может, и так, но' },
          ] },
          { type: 'blank', ru: 'Понимаю тебя, но это не так.', before: '', after: ' te, ali to nije tako.', answer: 'Razumem', options: ['Razumem', 'Čujem', 'Slažem', 'Vidim'] },
          { type: 'transform', sr: 'To nije tačno.', ru: 'Это неправда.', instruction: 'Смягчите: «Я бы не сказал, что…»', options: ['Ne bih rekao da je to tačno.', 'Ne govorim da je tačno.', 'Rekao bih da nije tačno.', 'Nisam rekao to tačno.'], answer: 0 },
          { type: 'build', ru: 'Может, и так, но я сомневаюсь.', sr: 'Možda i jeste, ali sumnjam.', extra: ['sigurno', 'znam'] },
        ],
      },
      {
        id: 's7u1l5',
        titleRu: 'Слова оценки',
        titleSr: 'Reči za ocenu',
        insight:
          'Оценка в сербском часто метафорична: sjajan («сияющий» — от sjanje), odličan («выдающийся»), vrhunski («вершинный» — от vrh «вершина»). Как и в русском, образ оценки растёт из пространственных образов.',
        exercises: [
          { type: 'choice', prompt: 'Это был выдающийся концерт.', promptLang: 'ru', options: ['To je bio odličan koncert.', 'To je bio loš koncert.', 'To je bio tih koncert.', 'To je bio moj koncert.'], answer: 0 },
          { type: 'choice', prompt: 'vrhunski', promptLang: 'sr', options: ['первоклассный', 'верхний', 'страшный', 'обычный'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'odličan', ru: 'отличный' },
            { sr: 'sjajan', ru: 'блестящий, классный' },
            { sr: 'vrhunski', ru: 'первоклассный' },
            { sr: 'solidan', ru: 'приличный, неплохой' },
            { sr: 'užasan', ru: 'ужасный' },
          ] },
          { type: 'blank', ru: 'Блестящая идея!', before: '', after: ' ideja!', answer: 'Sjajna', options: ['Sjajna', 'Užasna', 'Tihа', 'Moja'] },
          { type: 'minimal-pair', ru: 'приличный, сносный (о работе)', options: ['solidan', 'sladak'], answer: 0 },
          { type: 'transform', sr: 'Dobar je film.', ru: 'Хороший фильм.', instruction: 'Усильте оценку: «отличный»', options: ['Odličan je film.', 'Solidan je film.', 'Loš je film.', 'Film je dobar.'], answer: 0 },
        ],
      },
      {
        id: 's7u1l6',
        titleRu: 'Хвала и критика',
        titleSr: 'Hvala i kritika',
        insight:
          '«Hvala na pomoći» — «спасибо за помощь», но «Pohvalan sam» — «я доволен». Критика в сербской культуре прямее русской, но всё же чаще оборачивается в вопрос: «Zašto jednostavno...?» — «почему бы просто не…?»',
        exercises: [
          { type: 'choice', prompt: 'Спасибо за помощь.', promptLang: 'ru', options: ['Hvala na pomoći.', 'Hvala za pomoću.', 'Pohvala na pomoć.', 'Hvalim pomoć.'], answer: 0 },
          { type: 'choice', prompt: 'Ne valja to tako.', promptLang: 'sr', options: ['Так не годится.', 'Это не то.', 'Это не валяется.', 'Так не стоит.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'hvala na', ru: 'спасибо за' },
            { sr: 'ne valja', ru: 'не годится' },
            { sr: 'odlično urađeno', ru: 'отлично сделано' },
            { sr: 'moglo je bolje', ru: 'можно было лучше' },
            { sr: 'zašto jednostavno ne', ru: 'почему бы просто не' },
          ] },
          { type: 'blank', ru: 'Можно было лучше.', before: '', after: ' je moglo bolje.', answer: 'Bolje', options: ['Bolje', 'Lošije', 'Teže', 'Više'] },
          { type: 'build', ru: 'Почему бы просто не спросить?', sr: 'Zašto jednostavno ne pitaš?', extra: ['ne', 'pitaš'] },
          { type: 'choice', prompt: 'Оцените работу: «отлично сделано»', promptLang: 'ru', options: ['Odlično urađeno.', 'Loše urađeno.', 'Urađeno jutros.', 'Odlično jutros.'], answer: 0 },
        ],
      },
      {
        id: 's7u1l7',
        titleRu: 'Эвфемизмы',
        titleSr: 'Eufemizmi',
        insight:
          'Эвфемизм смягчает неприятное: «otišao je od nas» («ушёл от нас») вместо «umro je». Сербский, как и русский, обходится пространственными метафорами: ушёл, отошёл, нас покинул. Это маркер культуры речи C1: оценить ситуацию и выбрать дистанцию.',
        exercises: [
          { type: 'choice', prompt: '«Он ушёл от нас» — это эвфемизм…', promptLang: 'ru', options: ['смерти', 'отъезда', 'сна', 'болезни'], answer: 0 },
          { type: 'choice', prompt: 'On je otišao od nas.', promptLang: 'sr', options: ['Он нас покинул (умер).', 'Он ушёл в магазин.', 'Он уехал к нам.', 'Он отошёл от окна.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'otišao je od nas', ru: 'ушёл от нас (умер)' },
            { sr: 'nije više s nama', ru: 'его больше нет с нами' },
            { sr: 'napustio nas je', ru: 'он нас оставил' },
            { sr: 'preminuo je', ru: 'он скончался (книжн.)' },
            { sr: 'odmorio se zauvek', ru: 'отошёл навсегда (поэт.)' },
          ] },
          { type: 'blank', ru: 'Дедушка скончался (книжно).', before: 'Deda je ', after: '.', answer: 'preminuo', options: ['preminuo', 'otišao', 'spavao', 'odmorio'] },
          { type: 'transform', sr: 'Umro je.', ru: 'Он умер.', instruction: 'Смягчите эвфемизмом «ушёл от нас»', options: ['Otišao je od nas.', 'Otišao je do nas.', 'S nama je otišao.', 'On nas je otišao do.'], answer: 0 },
          { type: 'build', ru: 'Его больше нет с нами.', sr: 'Nije više s nama.', extra: ['On', 'je'] },
        ],
      },
      {
        id: 's7u1l8',
        titleRu: 'Преуменьшение и преувеличение',
        titleSr: 'Umanjenje i uvećanje',
        insight:
          '«Malo» в сербском — универсальное смягчение: «malo je kasno» — «немного поздно» (часто = совсем поздно). Преувеличение строится на strahovito («страшно»), užasno («ужасно»): «strahovito lepo» — «страшно красиво» — как русское «смертельно смешно».',
        exercises: [
          { type: 'choice', prompt: 'Это немного странно.', promptLang: 'ru', options: ['To je malo čudno.', 'To je jako čudno.', 'To je strašno čudno.', 'To nije čudno.'], answer: 0 },
          { type: 'choice', prompt: 'strašno lepo', promptLang: 'sr', options: ['очень красиво', 'страшно и красиво', 'некрасиво', 'красивый страх'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'malo', ru: 'немного (смягчение)' },
            { sr: 'jako', ru: 'очень' },
            { sr: 'strašno', ru: 'страшно (усиление)' },
            { sr: 'užasno', ru: 'ужасно (усиление)' },
            { sr: 'nisu ni malo', ru: 'ни капельки не' },
          ] },
          { type: 'blank', ru: 'Погода ужасно хорошая.', before: 'Vreme je ', after: ' dobro.', answer: 'užasno', options: ['užasno', 'malo', 'ne', 'mimo'] },
          { type: 'transform', sr: 'Hladno je.', ru: 'Холодно.', instruction: 'Усильте: «очень холодно» (разг., с усилителем)', options: ['Jako je hladno.', 'Malo je hladno.', 'Nije hladno.', 'Hladno je malo.'], answer: 0 },
          { type: 'minimal-pair', ru: '«немного» — универсальное смягчение', options: ['malo', 'veliko'], answer: 0 },
        ],
      },
      {
        id: 's7u1l9',
        titleRu: 'Частицы оценки: baš, stvarno, zaista',
        titleSr: 'Baš, stvarno, zaista',
        insight:
          '«Baš» — самая живая сербская частица: подтверждение («baš tako!» — «именно так!»), усиление («baš volim» — «очень люблю»), удивление. «Zaista» книжнее «действительно», «stvarno» разговорное — от stvar «вещь»: «по-вещному», по существу.',
        exercises: [
          { type: 'choice', prompt: '— Значит, договорились? — Именно так!', promptLang: 'ru', options: ['— Znači, dogovoreno? — Baš tako!', '— Znači, dogovoreno? — Baš ne!', '— Znači, dogovoreno? — Stvarno tako!', '— Znači, dogovoreno? — Zaista ne!'], answer: 0 },
          { type: 'choice', prompt: 'Zaista je lepa.', promptLang: 'sr', options: ['Она действительно красивая.', 'Она страшно красивая.', 'Она красивая вещь.', 'Она вообще не красивая.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'baš tako', ru: 'именно так' },
            { sr: 'stvarno', ru: 'действительно (разг.)' },
            { sr: 'zaista', ru: 'действительно (книжн.)' },
            { sr: 'baš volim', ru: 'очень люблю' },
            { sr: 'nisam baš', ru: 'не совсем' },
          ] },
          { type: 'blank', ru: 'Я очень люблю этот град.', before: '', after: ' volim taj grad.', answer: 'Baš', options: ['Baš', 'Zaista ne', 'Malo', 'Nisam'] },
          { type: 'transform', sr: 'To je istina.', ru: 'Это правда.', instruction: 'Усильте частицей: «Это действительно правда»', options: ['To je zaista istina.', 'To je istina baš.', 'Baš je istina to.', 'To nije istina.'], answer: 0 },
          { type: 'build', ru: '— Красиво, правда? — Именно!', sr: '— Lepo, zar ne? — Baš!', extra: ['li', 'da'] },
        ],
      },
      {
        id: 's7u1l10',
        titleRu: 'Сомнение и предположение',
        titleSr: 'Sumnja i pretpostavka',
        insight:
          '«Čini mi se» (мне кажется) — от činiti «делать»: впечатление «делается» само. «Izgleda da...» (похоже, что) — от izgledati «выглядеть». Оба — интроекты: говорящий дистанцируется от утверждения.',
        exercises: [
          { type: 'choice', prompt: 'Мне кажется, ты устал.', promptLang: 'ru', options: ['Čini mi se da si umoran.', 'Vidim te da si umoran.', 'Mislim te umoran.', 'Znam da si umoran.'], answer: 0 },
          { type: 'choice', prompt: 'Izgleda da će sutra sneg.', promptLang: 'sr', options: ['Похоже, завтра будет снег.', 'Завтра точно снег.', 'Снег выглядит так.', 'Я хочу снег завтра.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čini mi se', ru: 'мне кажется' },
            { sr: 'izgleda da', ru: 'похоже, что' },
            { sr: 'valjda', ru: 'наверное (неуверенно)' },
            { sr: 'teško da', ru: 'вряд ли' },
            { sr: 'sigurno ne', ru: 'точно нет' },
          ] },
          { type: 'blank', ru: 'Вряд ли он придёт.', before: '', after: ' će doći.', answer: 'Teško', options: ['Teško', 'Sigurno', 'Čini', 'Izgleda'] },
          { type: 'transform', sr: 'Doći će.', ru: 'Он придёт.', instruction: 'Выразите сомнение: «Вряд ли придёт»', options: ['Teško da će doći.', 'Sigurno će doći.', 'Čini mi se da dolazi.', 'Valjda ne dolazi.'], answer: 0 },
          { type: 'build', ru: 'Похоже, мы опоздали.', sr: 'Izgleda da smo zakasnili.', extra: ['valjda', 'sigurno'] },
        ],
      },
      {
        id: 's7u1l11',
        titleRu: 'Чужое мнение и слухи',
        titleSr: 'Tuđe mišljenje',
        insight:
          'Чтобы не отвечать за слова, сербский перекладывает мнение на других: «Kažu da...» («говорят, что»), «navodno» («якобы»), «po njegovim rečima» («по его словам»). «Navodno» — от voditi «вести»: слово, которое «привели», но не подтвердили.',
        exercises: [
          { type: 'choice', prompt: 'Говорят, он богатый.', promptLang: 'ru', options: ['Kažu da je bogat.', 'Govorim da je bogat.', 'Kaže se da sam bogat.', 'Rekao je bogat.'], answer: 0 },
          { type: 'choice', prompt: 'Navodno je sve gotovo.', promptLang: 'sr', options: ['Якобы всё готово.', 'Всё точно готово.', 'Наводка готова.', 'Всё готово для него.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kažu da', ru: 'говорят, что' },
            { sr: 'navodno', ru: 'якобы' },
            { sr: 'po njegovim rečima', ru: 'по его словам' },
            { sr: 'prema vestima', ru: 'по новостям' },
            { sr: 'čuje se', ru: 'слышно (ходит слух)' },
          ] },
          { type: 'blank', ru: 'По её словам, всё в порядке.', before: '', after: ' njenim rečima, sve je u redu.', answer: 'Po', options: ['Po', 'Navodno', 'Kažu', 'Prema'] },
          { type: 'build', ru: 'Якобы они уже продали кућу.', sr: 'Navodno su već prodali kuću.', extra: ['sigurno', 'kažu'] },
          { type: 'choice', prompt: 'Какая конструкция передаёт НЕпроверенную информацию?', promptLang: 'ru', options: ['Navodno je tako.', 'Video sam to.', 'Znam izvore.', 'Proverio sam.'], answer: 0 },
        ],
      },
      {
        id: 's7u1l12',
        titleRu: 'Тренировка: высказать мнение',
        titleSr: 'Vežba: iznijeti mišljenje',
        insight:
          'Соберите цепочку: смягчение («čini mi se») → позиция («smatram da») → поддержка («u pravu si») или вежливый спор («ne bih rekao»). Это каркас любой сербской дискуссии.',
        exercises: [
          { type: 'transform', sr: 'To je dobra ideja.', ru: 'Это хорошая идея.', instruction: 'Скажите как позицию: «Считаю, что…»', options: ['Smatram da je to dobra ideja.', 'Mislim da je dobra ideja.', 'Možda je dobra ideja.', 'Znam da je dobra ideja.'], answer: 0 },
          { type: 'transform', sr: 'Ovaj film je dosadan.', ru: 'Этот фильм скучный.', instruction: 'Смягчите: «Мне кажется…»', options: ['Čini mi se da je ovaj film dosadan.', 'Znam da je film dosadan.', 'Film je baš dosadan.', 'Ovaj film je sigurno dosadan.'], answer: 0 },
          { type: 'choice', prompt: 'Вежливо не согласиться: «Я бы не сказал, что это дорого»', promptLang: 'ru', options: ['Ne bih rekao da je to skupo.', 'To nije skupo, gluposti!', 'Ne znam cenu uopšte.', 'Skupo je, priznaj.'], answer: 0 },
          { type: 'blank', ru: '— По-моему, поздно ехать. — Именно так.', before: '— Po meni je kasno ići. — ', after: ' tako.', answer: 'Baš', options: ['Baš', 'Ne', 'Malo', 'Zaista ne'] },
          { type: 'match', pairs: [
            { sr: 'smatram da', ru: 'считаю, что' },
            { sr: 'čini mi se', ru: 'мне кажется' },
            { sr: 'ne bih rekao', ru: 'я бы не сказал' },
            { sr: 'baš tako', ru: 'именно так' },
            { sr: 'po meni', ru: 'по-моему' },
          ] },
          { type: 'build', ru: 'Я бы не сказал, что она права.', sr: 'Ne bih rekao da je u pravu.', extra: ['znam', 'sigurno'] },
        ],
      },
      {
        id: 's7u1l13',
        titleRu: 'Обзор: мнение и оценка',
        titleSr: 'Pregled: mišljenje',
        insight:
          'Итог темы: уверенность — шкалой (možda → verovatno → smatram → znam), несогласие — через условное («ne bih rekao»), оценка — через метафоры (sjajan, vrhunski). Одна и та же мысль в сербском почти всегда имеет три регистра.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'možda', ru: 'может быть' },
            { sr: 'verovatno', ru: 'вероятно' },
            { sr: 'smatram da', ru: 'считаю, что' },
            { sr: 'ne bih rekao', ru: 'я бы не сказал' },
            { sr: 'odličan', ru: 'отличный' },
            { sr: 'sjajan', ru: 'блестящий' },
            { sr: 'navodno', ru: 'якобы' },
          ] },
          { type: 'choice', prompt: 'Какое слово НЕ подходит к шкале уверенности?', promptLang: 'ru', options: ['užasan', 'verovatno', 'sigurno', 'verujem'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi vreličinu: «Čini mi se da je kasno.»', promptLang: 'sr', options: ['Мне кажется, что поздно.', 'Я знаю, что поздно.', 'Вряд ли поздно.', 'Точно поздно.'], answer: 0 },
          { type: 'blank', ru: 'Якобы он уволился.', before: '', after: ' je dao otkaz.', answer: 'Navodno', options: ['Navodno', 'Sigurno', 'Smatram', 'Baš'] },
          { type: 'build', ru: 'По-моему, это первоклассная работа.', sr: 'Po meni, to je vrhunski posao.', extra: ['užasan', 'loš'] },
          { type: 'transform', sr: 'Ona je u pravu.', ru: 'Она права.', instruction: 'Вежливо не согласьтесь', options: ['Ne bih rekao da je u pravu.', 'Ona nikad nije u pravu.', 'Ne razumem je.', 'U pravu je i ja.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's7u2',
    titleRu: 'Аргументация',
    titleSr: 'Argumentacija',
    icon: 'Scale',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Каркас аргумента: тезис → аргумент → пример',
        paragraphs: [
          'Сербская академическая норма та же, что русская: сначала tvrdnja (утверждение), затем razlog (причина) с jer/zato što, потom primer (пример). Связки jer («потому что») ставит причину после следствия, a zato što позволяет начать с причины.',
          '«Dokaz» — доказательство, «primer» — пример, «zaključak» — вывод. Эти пять слов составляют скелет любого эссе и дискуссии.',
        ],
        examples: [
          { sr: 'Tvrdim da je tako, jer...', ru: 'Утверждаю, что так, потому что...' },
          { sr: 'Zato što kasni, kasnimo i mi.', ru: 'Поскольку он опаздывает, опаздываем и мы.' },
          { sr: 'Na primer, uzmimo gradski prevoz.', ru: 'Например, возьмём городской транспорт.' },
        ],
      },
      {
        heading: 'Связки мышления',
        paragraphs: [
          'Вывод: dakle, stoga, prema tome, zaključno. Противопоставление: međutim, ipak, s druge strane, nasuprot tome. Уступка: iako, ma kako, uprkos tome.',
          '«Ipak» сильнее «ali»: это «всё же» после взвешивания. «Međutim» (книжное «однако») — от među «между»: пауза, чтобы показать другую сторону.',
        ],
        examples: [
          { sr: 'Skupo je; ipak vredi.', ru: 'Дорого; однако стоит того.' },
          { sr: 'Međutim, postoji drugi problem.', ru: 'Однако есть другая проблема.' },
          { sr: 'Iako kasni, stići će.', ru: 'Хоть он и опаздывает, успеет.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's7u2l14',
        titleRu: 'Тезис и утверждение',
        titleSr: 'Teza i tvrdnja',
        insight:
          '«Tvrdnja» — от tvrd («твёрдый»): то, что утверждается твёрдо. Академический глагол — «tvrdim da...» (утверждаю). В разговоре его смягчают: «mislim/smatram da...». Тезис без связки «da» звучит категорично: «Stvari su loše» — «Дела плохи».',
        exercises: [
          { type: 'choice', prompt: 'Я утверждаю, что это правда.', promptLang: 'ru', options: ['Tvrdim da je to istina.', 'Mislim da je to istina.', 'Kažu da je to istina.', 'Pitam da li je istina.'], answer: 0 },
          { type: 'choice', prompt: 'tvrdnja', promptLang: 'sr', options: ['утверждение', 'твёрдость (матер.)', 'причина', 'вывод'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'tvrdnja', ru: 'утверждение' },
            { sr: 'teza', ru: 'тезис' },
            { sr: 'dokaz', ru: 'доказательство' },
            { sr: 'razlog', ru: 'причина' },
            { sr: 'zaključak', ru: 'вывод' },
          ] },
          { type: 'blank', ru: 'Его утверждение не имеет доказательств.', before: 'Njegova ', after: ' nema dokaza.', answer: 'tvrdnja', options: ['tvrdnja', 'teza', 'razlog', 'prica'] },
          { type: 'build', ru: 'Я утверждаю, что он не прав.', sr: 'Tvrdim da nije u pravu.', extra: ['mislim', 'pitam'] },
          { type: 'transform', sr: 'Mislim da je tako.', ru: 'Думаю, что так.', instruction: 'Скажите твёрже: «Утверждаю, что так»', options: ['Tvrdim da je tako.', 'Možda je tako.', 'Kažu da je tako.', 'Pitam da je tako.'], answer: 0 },
        ],
      },
      {
        id: 's7u2l15',
        titleRu: 'Аргумент: jer и zato što',
        titleSr: 'Jer i zato što',
        insight:
          'Две стороны одной причины: «jer» идёт после следствия ( Kasnim, jer sam ustao kasno), «zato što» может начинать фразу (Zato što kasnim, idem peške). Русский «потому что» ведёт себя так же — дельта нулевая.',
        exercises: [
          { type: 'choice', prompt: 'Я опоздал, потому что встал поздно.', promptLang: 'ru', options: ['Kasnio sam, jer sam kasno ustao.', 'Kasnio sam zato kasno ustao.', 'Jer sam kasnio, ustao sam.', 'Zato sam ustao, jer kasnim.'], answer: 0 },
          { type: 'choice', prompt: 'Zato što je hladno, ostajemo kući.', promptLang: 'sr', options: ['Поскольку холодно, остаёмся дома.', 'Поэтому холодно, остаёмся дома.', 'Холодно, потому что дома.', 'Мы уходим, потому что холодно.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'jer', ru: 'потому что (после)' },
            { sr: 'zato što', ru: 'поскольку (может в начале)' },
            { sr: 'zbog', ru: 'из-за (+ род.)' },
            { sr: 'usled', ru: 'вследствие (книжн.)' },
            { sr: 'razlog', ru: 'причина' },
          ] },
          { type: 'blank', ru: 'Из-за дождя отменили матч.', before: '', after: ' kiše, meč je otkazan.', answer: 'Zbog', options: ['Zbog', 'Jer', 'Zato što', 'Iako'] },
          { type: 'build', ru: 'Поскольку поздно, идём пешком.', sr: 'Zato što je kasno, idemo peške.', extra: ['jer', 'iako'] },
          { type: 'transform', sr: 'Ostajem zbog kiše.', ru: 'Я остаюсь из-за дождя.', instruction: 'Раскройте причину связкой «jer»', options: ['Ostajem, jer pada kiša.', 'Ostajem, iako pada kiša.', 'Jer kiša, ostajem.', 'Zbog kiša ostajem.'], answer: 0 },
        ],
      },
      {
        id: 's7u2l16',
        titleRu: 'Пример и иллюстрация',
        titleSr: 'Primer i ilustracija',
        insight:
          '«Na primer» — универсально, но элегантнее: «npr.» (сокращение), «uzmimo...» («возьмём...»), «tako, na primer,...». В эссе пример вводится двоеточием: «Dokaz: ...» — «Доказательство: …».',
        exercises: [
          { type: 'choice', prompt: 'Например, возьмём метро.', promptLang: 'ru', options: ['Na primer, uzmimo metro.', 'Na primer, uzmemo metro.', 'Primer je metro.', 'Uzmi primer metro.'], answer: 0 },
          { type: 'choice', prompt: 'Uzmimo, na primer, slobodno vreme.', promptLang: 'sr', options: ['Возьмём, например, свободное время.', 'Мы берём свободное время.', 'Например, время свободно.', 'Свободный пример времени.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'na primer', ru: 'например' },
            { sr: 'npr.', ru: 'напр. (сокр.)' },
            { sr: 'uzmimo', ru: 'возьмём (предложение)' },
            { sr: 'takođe', ru: 'также' },
            { sr: 'posebno', ru: 'особенно' },
          ] },
          { type: 'blank', ru: 'Град переполнен, особенно летом.', before: 'Grad je prenapunjen, ', after: ' leti.', answer: 'posebno', options: ['posebno', 'naprimer', 'takođe', 'uzmimo'] },
          { type: 'build', ru: 'Возьмём, к примеру, этот случай.', sr: 'Uzmimo, na primer, ovaj slučaj.', extra: ['naprimer', 'tako'] },
          { type: 'choice', prompt: 'Какое слово добавляет второй пример к первому?', promptLang: 'ru', options: ['takođe', 'međutim', 'zbog', 'ipak'], answer: 0 },
        ],
      },
      {
        id: 's7u2l17',
        titleRu: 'Связки вывода: stoga, dakle',
        titleSr: 'Stoga, dakle',
        insight:
          '«Dakle» — старое логическое «итак» (как русское «итак»), «stoga» — «поэтому» повышенного регистра, «prema tome» — «следовательно». В разговоре все три заменяет «znači»: «Znači, dolaziš?» — «Значит, придёшь?».',
        exercises: [
          { type: 'choice', prompt: 'Итак, договорились.', promptLang: 'ru', options: ['Dakle, dogovoreno.', 'Stoga dogovoreno.', 'Međutim dogovoreno.', 'Iako dogovoreno.'], answer: 0 },
          { type: 'choice', prompt: 'Prema tome, moramo ići.', promptLang: 'sr', options: ['Следовательно, мы должны идти.', 'Вопреки этому, идём.', 'Перед тем как идти.', 'Кроме того, идём.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'dakle', ru: 'итак' },
            { sr: 'stoga', ru: 'поэтому (книжн.)' },
            { sr: 'prema tome', ru: 'следовательно' },
            { sr: 'znači', ru: 'значит (разг.)' },
            { sr: 'zaključno', ru: 'в заключение' },
          ] },
          { type: 'blank', ru: 'Значит, ты не придёшь?', before: '', after: ', ne dolaziš?', answer: 'Znači', options: ['Znači', 'Dakle da', 'Stoga', 'Međutim'] },
          { type: 'transform', sr: 'Nema novca. Ne idemo.', ru: 'Нет денег. Не идём.', instruction: 'Соедините связкой «поэтому»', options: ['Nema novca; stoga ne idemo.', 'Nema novca; međutim idemo.', 'Stoga novca, idemo.', 'Idemo jer nema novca.'], answer: 0 },
          { type: 'build', ru: 'Следовательно, всё готово.', sr: 'Prema tome, sve je gotovo.', extra: ['međutim', 'iako'] },
        ],
      },
      {
        id: 's7u2l18',
        titleRu: 'Противопоставление: međutim, ipak',
        titleSr: 'Međutim, ipak',
        insight:
          '«Međutim» (од među «между») — пауза между двумя сторонами, книжное «однако». «Ipak» — «всё же», результат внутреннего взвешивания. «S druge strane» открывает весы аргументации: «с другой стороны».',
        exercises: [
          { type: 'choice', prompt: 'Дорого. Всё же стоит того.', promptLang: 'ru', options: ['Skupo je. Ipak vredi.', 'Skupo je. Međutim vredi.', 'Skupo je. Stoga vredi.', 'Skupo je. Jer vredi.'], answer: 0 },
          { type: 'choice', prompt: 'S druge strane, to nije jedini problem.', promptLang: 'sr', options: ['С другой стороны, это не единственная проблема.', 'Со второй страницы проблемы нет.', 'На втором месте — проблема.', 'В стороне от проблемы.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'međutim', ru: 'однако' },
            { sr: 'ipak', ru: 'всё же' },
            { sr: 's druge strane', ru: 'с другой стороны' },
            { sr: 'nasuprot tome', ru: 'вопреки этому' },
            { sr: 'osim toga', ru: 'кроме того' },
          ] },
          { type: 'blank', ru: 'Однако остаётся вопрос.', before: '', after: ' ostaje pitanje.', answer: 'Međutim', options: ['Međutim', 'Ipak', 'Stoga', 'Jer'] },
          { type: 'transform', sr: 'Hoću da kupim. Nema para.', ru: 'Хочу купить. Нет денег.', instruction: 'Соедините: «Хочу купить; однако…»', options: ['Hoću da kupim; međutim, nema para.', 'Hoću da kupim; jer nema para.', 'Hoću da kupim; stoga nema para.', 'Kupim, ipak para.'], answer: 0 },
          { type: 'minimal-pair', ru: '«всё же» — после взвешивания', options: ['ipak', 'istok'], answer: 0 },
        ],
      },
      {
        id: 's7u2l19',
        titleRu: 'Уступка и контраргумент',
        titleSr: 'Kontraargument',
        insight:
          '«Iako» (хотя) уступает факт, но не вывод: «Iako kasni, uspeće» — «Хоть и опаздывает, успеет». Сильнее — «ma kako» + даже: «Ma kako bilo, neću» — «Как бы ни было, не буду». Контраргумент начинается со слушания: «Razumem argument, ali...»',
        exercises: [
          { type: 'choice', prompt: 'Хотя поздно, пойдём.', promptLang: 'ru', options: ['Iako je kasno, ići ćemo.', 'Jer je kasno, ići ćemo.', 'Kasno je, stoga idemo.', 'Kasno je; dakle ne idemo.'], answer: 0 },
          { type: 'choice', prompt: 'Ma kako se trudio, nije uspeo.', promptLang: 'sr', options: ['Как бы он ни старался, не добился.', 'Он старался, и поэтому добился.', 'Он не старался совсем.', 'Он добился, потому что старался.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'iako', ru: 'хотя' },
            { sr: 'ma kako', ru: 'как бы ни' },
            { sr: 'uprkos tome', ru: 'несмотря на это' },
            { sr: 'čak i ako', ru: 'даже если' },
            { sr: 'osim ako', ru: 'если только не' },
          ] },
          { type: 'blank', ru: 'Несмотря на дождь, игра продолжается.', before: '', after: ' kiši, igra se nastavlja.', answer: 'Uprkos', options: ['Uprkos', 'Iako', 'Jer', 'Zbog'] },
          { type: 'build', ru: 'Я понимаю аргумент, но не согласен.', sr: 'Razumem argument, ali se ne slažem.', extra: ['jer', 'stoga'] },
          { type: 'transform', sr: 'Kasni. Stići će.', ru: 'Опаздывает. Успеет.', instruction: 'Соедините уступкой: «Хоть и опаздывает»', options: ['Iako kasni, stići će.', 'Jer kasni, stići će.', 'Kasni; međutim neće stići.', 'Kasni, stoga stići.'], answer: 0 },
        ],
      },
      {
        id: 's7u2l20',
        titleRu: 'Вопрос-возражение',
        titleSr: 'Pitanje kao prigovor',
        insight:
          'Вопрос может быть аргументом: «Zašto onda...?» («почему тогда…?»), «Kako to da...?» («как так, что…?»), «A šta ako...?» («а что, если…?»). Это дискуссионный приём: оппонент сам ищет ответ.',
        exercises: [
          { type: 'choice', prompt: 'Почему тогда вообще идти?', promptLang: 'ru', options: ['Zašto onda uopšte ići?', 'Zašto onda ne ići?', 'Kako onda ići?', 'Šta onda ići?'], answer: 0 },
          { type: 'choice', prompt: 'A šta ako padne kiša?', promptLang: 'sr', options: ['А что, если пойдёт дождь?', 'Что упало с неба?', 'Куда идёт дождь?', 'Дождь уже падал?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'zašto onda', ru: 'почему тогда' },
            { sr: 'kako to da', ru: 'как так, что' },
            { sr: 'a šta ako', ru: 'а что, если' },
            { sr: 'zar ne', ru: 'разве не' },
            { sr: 'pa kako', ru: 'да как же' },
          ] },
          { type: 'blank', ru: 'Как так, что он всё знает?', before: '', after: ' on sve zna?', answer: 'Kako to da', options: ['Kako to da', 'Zašto onda', 'A šta ako', 'Zar'] },
          { type: 'build', ru: 'Разве это не очевидно?', sr: 'Zar to nije očigledno?', extra: ['zašto', 'onda'] },
          { type: 'transform', sr: 'Nećemo ići ako bude kiša.', ru: 'Не пойдём, если будет дождь.', instruction: 'Замените возражением: «А что, если…?»', options: ['A šta ako bude kiša?', 'Zašto onda ne ići?', 'Kako to da kiša?', 'Zar neće kiša?'], answer: 0 },
        ],
      },
      {
        id: 's7u2l21',
        titleRu: 'Согласие с поправкой: da, ali',
        titleSr: 'Saglasnost uz ispravku',
        insight:
          '«Da, ali...» — самый продуктивный ход спора: признать часть тезиса и сузить его. Полный синоним — «tačno, samo...» («верно, только…»). Сербское «samo» здесь не «только-лишь», а мягкое «просто/однако».',
        exercises: [
          { type: 'choice', prompt: 'Да, но не совсем.', promptLang: 'ru', options: ['Da, ali ne sasvim.', 'Da, i sasvim.', 'Ali, da ne.', 'Ne, ali sasvim.'], answer: 0 },
          { type: 'choice', prompt: 'Tačno, samo nije ceo problem.', promptLang: 'sr', options: ['Верно, только это не вся проблема.', 'Точно, только не проблема.', 'Правильно, вся проблема.', 'Точное время, проблема.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'da, ali', ru: 'да, но' },
            { sr: 'tačno, samo', ru: 'верно, только' },
            { sr: 'u nečemu da, u nečemu ne', ru: 'в чём-то да, в чём-то нет' },
            { sr: 'delimično se slažem', ru: 'частично согласен' },
            { sr: 'to je drugo pitanje', ru: 'это другой вопрос' },
          ] },
          { type: 'blank', ru: 'Я частично согласен с тобой.', before: '', after: ' se slažem s tobom.', answer: 'Delimično', options: ['Delimično', 'Sasvim', 'Nikako', 'Stoga'] },
          { type: 'transform', sr: 'Ne slažem se.', ru: 'Я не согласен.', instruction: 'Смягчите: признайте часть тезиса', options: ['Delimično se slažem.', 'Sasvim se slažem.', 'Ne slažem se sasvim ni malo.', 'Stoga se slažem.'], answer: 0 },
          { type: 'build', ru: 'Верно, только это другой вопрос.', sr: 'Tačno, samo to je drugo pitanje.', extra: ['ali', 'jer'] },
        ],
      },
      {
        id: 's7u2l22',
        titleRu: 'Резюме и вывод',
        titleSr: 'Rezime i zaključak',
        insight:
          '«Ukratko» — «кратко» (от kratak), «zaključno» — «в заключение» (от zaključak «вывод», букв. «запирание» концов). В устной речи вывод открывается «dakle» или просто «znači».',
        exercises: [
          { type: 'choice', prompt: 'Коротко: план хорош.', promptLang: 'ru', options: ['Ukratko: plan je dobar.', 'Zaključno plan.', 'Kratak plan je.', 'Ukratko je plan.'], answer: 0 },
          { type: 'choice', prompt: 'U zaključku, sve je jasno.', promptLang: 'sr', options: ['В заключение — всё ясно.', 'В комнате всё ясно.', 'Коротко: ничего ясного.', 'Вывод: ничего не ясно.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ukratko', ru: 'коротко, суть' },
            { sr: 'u zaključku', ru: 'в заключение' },
            { sr: 'sve u svemu', ru: 'в общем-то' },
            { sr: 'suština', ru: 'суть' },
            { sr: 'poenta', ru: 'смысл, мораль' },
          ] },
          { type: 'blank', ru: 'В общем-то, я доволен.', before: '', after: ', zadovoljan sam.', answer: 'Sve u svemu', options: ['Sve u svemu', 'Ukratko', 'Međutim', 'Jer'] },
          { type: 'build', ru: 'Суть вот в чём.', sr: 'Suština je ovde.', extra: ['poenta', 'tamo'] },
          { type: 'transform', sr: 'Dugo pričamo. Plan radi.', ru: 'Долго говорим. План работает.', instruction: 'Скажите вывод: «Коротко: план работает»', options: ['Ukratko: plan radi.', 'Zaključno pričamo.', 'Sve u svemu pričamo.', 'Poenta je priča.'], answer: 0 },
        ],
      },
      {
        id: 's7u2l23',
        titleRu: 'Ведение дискуссии',
        titleSr: 'Vođenje diskusije',
        insight:
          'Хозяин дискуссии даёт слово: «Izvolite» («пожалуйста, слово»), «vaše mišljenje?» («ваше мнение?»), собирает вывод: «da rezimiramo» («подведём итог»). «Rasprava» — спор, «diskusija» — обсуждение.',
        exercises: [
          { type: 'choice', prompt: 'Давайте подведём итог.', promptLang: 'ru', options: ['Da rezimiramo.', 'Da raspravimo.', 'Da zaključimo vrata.', 'Da diskutujemo zauvek.'], answer: 0 },
          { type: 'choice', prompt: 'Izvolite, vaše mišljenje?', promptLang: 'sr', options: ['Пожалуйста, ваше мнение?', 'Ваше мнение запрещено.', 'Извольте уйти.', 'Мнение ваше воле.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'izvolite', ru: 'пожалуйста (слово)' },
            { sr: 'vaše mišljenje', ru: 'ваше мнение' },
            { sr: 'da rezimiramo', ru: 'подведём итог' },
            { sr: 'rasprava', ru: 'спор' },
            { sr: 'diskusija', ru: 'обсуждение' },
          ] },
          { type: 'blank', ru: 'Дискуссия перешла в спор.', before: 'Diskusija je prerasla u ', after: '.', answer: 'raspravu', options: ['raspravu', 'rezime', 'ukratko', 'poentu'] },
          { type: 'build', ru: 'Пожалуйста, выскажитесь.', sr: 'Izvolite, iznesite mišljenje.', extra: ['izvolite', 'ukratko'] },
          { type: 'choice', prompt: 'Что говорит ведущий, чтобы завершить обсуждение?', promptLang: 'ru', options: ['Da rezimiramo.', 'Izvolite, počnite.', 'A šta ako?', 'Nastavite raspravu.'], answer: 0 },
        ],
      },
      {
        id: 's7u2l24',
        titleRu: 'Письменная аргументация',
        titleSr: 'Pismena argumentacija',
        insight:
          'Сербское эссе — «esej» или «sastav» (от sastaviti «составить»). Структура жёсткая: uvod (введение) → razvoj (развитие) → zaključak (вывод). Вводные фразы те же: «Pre svega» («прежде всего»), «Nakon toga» («после этого»), «Na kraju» («в конце»).',
        exercises: [
          { type: 'choice', prompt: 'Сочинение (школьное)', promptLang: 'ru', options: ['sastav', 'esej', 'zaključak', 'rasprava'], answer: 0 },
          { type: 'choice', prompt: 'Pre svega, treba razmisliti o ceni.', promptLang: 'sr', options: ['Прежде всего, нужно подумать о цене.', 'Перед всеми стоит цена.', 'Сначала была цена.', 'В первых рядах — цена.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'uvod', ru: 'введение' },
            { sr: 'razvoj', ru: 'развитие' },
            { sr: 'zaključak', ru: 'вывод' },
            { sr: 'pre svega', ru: 'прежде всего' },
            { sr: 'na kraju', ru: 'в конце' },
          ] },
          { type: 'blank', ru: 'В конце — вывод.', before: '', after: ' — zaključak.', answer: 'Na kraju', options: ['Na kraju', 'Pre svega', 'Uvod', 'Jer'] },
          { type: 'build', ru: 'Прежде всего, у нас нет времени.', sr: 'Pre svega, nemamo vremena.', extra: ['na', 'kraju'] },
          { type: 'transform', sr: 'Pišemo uvod.', ru: 'Пишем введение.', instruction: 'Добавьте переход к выводу: «в конце»', options: ['Na kraju pišemo zaključak.', 'Pre svega pišemo zaključak.', 'Uvod pišemo na kraju.', 'Zaključak je uvod.'], answer: 0 },
        ],
      },
      {
        id: 's7u2l25',
        titleRu: 'Тренировка: связки мышления',
        titleSr: 'Vežba: veznici mišljenja',
        insight:
          'Проверьте себя: причина — jer/zato što/zbog; вывод — dakle/stoga/prema tome; противопоставление — međutim/ipak/s druge strane; уступка — iako/ma kako. Связка выбирается логикой, а не длиной слова.',
        exercises: [
          { type: 'transform', sr: 'Nema mesta. Ne idemo.', ru: 'Нет места. Не идём.', instruction: 'Соедините связкой «поэтому»', options: ['Nema mesta; stoga ne idemo.', 'Nema mesta; međutim idemo.', 'Jer nema mesta idemo.', 'Iako nema mesta, idemo.'], answer: 0 },
          { type: 'transform', sr: 'Biće teško. Pokušaćemo.', ru: 'Будет трудно. Попробуем.', instruction: 'Соедините: «Хоть и будет трудно»', options: ['Iako će biti teško, pokušaćemo.', 'Jer će biti teško, pokušaćemo.', 'Biće teško; stoga pokušaćemo.', 'Teško je; dakle ne pokušavamo.'], answer: 0 },
          { type: 'choice', prompt: 'Выберите уступку: «___ дождит, играем.»', promptLang: 'ru', options: ['Iako pada kiša', 'Jer pada kiša', 'Stoga kiša', 'Zbog kiše'], answer: 0 },
          { type: 'blank', ru: 'Он опаздывает; однако успеет.', before: 'Kasni; ', after: ' će stići.', answer: 'međutim', options: ['međutim', 'jer', 'stoga', 'iako'] },
          { type: 'match', pairs: [
            { sr: 'stoga', ru: 'поэтому' },
            { sr: 'iako', ru: 'хотя' },
            { sr: 'međutim', ru: 'однако' },
            { sr: 'zbog', ru: 'из-за' },
            { sr: 'ukratko', ru: 'коротко' },
          ] },
          { type: 'build', ru: 'Поскольку поздно, остаёмся.', sr: 'Zato što je kasno, ostajemo.', extra: ['jer', 'ipak'] },
        ],
      },
      {
        id: 's7u2l26',
        titleRu: 'Обзор: аргументация',
        titleSr: 'Pregled: argumentacija',
        insight:
          'Итог темы: тезис (tvrdim da) → причина (jer/zato što) → пример (na primer) → возражение (međutim, iako) → резюме (ukratko, zaključno). Кто владеет связками, тот владеет дискуссией.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'tvrdnja', ru: 'утверждение' },
            { sr: 'jer', ru: 'потому что' },
            { sr: 'na primer', ru: 'например' },
            { sr: 'međutim', ru: 'однако' },
            { sr: 'iako', ru: 'хотя' },
            { sr: 'ukratko', ru: 'коротко' },
            { sr: 'zaključak', ru: 'вывод' },
          ] },
          { type: 'choice', prompt: 'Какая связка вводит ПРИЧИНУ?', promptLang: 'ru', options: ['jer', 'međutim', 'stoga', 'ipak'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi veznika za ustupli: «___ je kasno, idemo.»', promptLang: 'sr', options: ['Iako', 'Jer', 'Zato što', 'Dakle'], answer: 0 },
          { type: 'blank', ru: 'Следовательно, мы согласны.', before: '', after: ', slažemo se.', answer: 'Prema tome', options: ['Prema tome', 'Jer', 'Iako', 'Na primer'] },
          { type: 'build', ru: 'Утверждаю, что это верно, потому что я видел.', sr: 'Tvrdim da je tačno, jer sam video.', extra: ['međutim', 'iako'] },
          { type: 'transform', sr: 'Skupo je. Vredi.', ru: 'Дорого. Стоит того.', instruction: 'Соедините: «Дорого; однако стоит»', options: ['Skupo je; međutim, vredi.', 'Skupo je; jer vredi.', 'Skupo je; stoga vredi.', 'Iako skupo, ne vredi.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's7u3',
    titleRu: 'Эмоции и коннотации',
    titleSr: 'Emocije i konotacije',
    icon: 'HeartPulse',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Эмоции — это тоже система',
        paragraphs: [
          'Базовые эмоции: radost (радость), tuga (грусть), strah (страх), ljutnja (гнев), iznenađenje (удивление), gađenje (отвращение). Глаголы эмоции чаще возвратные или с dative: bojim se, ljutim se, nerviram se.',
          '«Dati» эмоцию: «bilo mi je drago» (мне было приятно — букв. «это было мне приятным»), «žao mi je» (мне жаль). Это безличная конструкция с dativom, как русское «мне весело».',
        ],
        examples: [
          { sr: 'Bojim se.', ru: 'Я боюсь.' },
          { sr: 'Bilo mi je drago.', ru: 'Мне было приятно.' },
          { sr: 'Žao mi je.', ru: 'Мне жаль.' },
        ],
      },
      {
        heading: 'Коннотации: маленькие суффиксы — большой смысл',
        paragraphs: [
          'Деминутивы (-ić, -če, -ka) не только уменьшают, но и меняют тон: kućica — «домик» (ласково), kuća — нейтрально. Книжка→knjiga, psе→pas. В разговоре сербский щедро деминутивизирует: kafica, pivce, moment...',
          'Некоторые слова несут готовую оценку: «mala» о женщине может быть лаской или обидой — контекст решает всё, как в русском.',
        ],
        examples: [
          { sr: 'kuća — kućica', ru: 'дом — домик' },
          { sr: 'pas — psе', ru: 'пёс — пёсик (разг. шутл.)' },
          { sr: 'kafa — kafica', ru: 'кофе — кофеёк (ласк.)' },
        ],
      },
    ],
    lessons: [
      {
        id: 's7u3l27',
        titleRu: 'Называем эмоции',
        titleSr: 'Kako se zovu emocije',
        insight:
          'Большинство эмоций — существительные женского рода на -a: tuga, radost, strah (муж.), ljutnja. Русскому «грусть» соответствует tuga — то же славянское слово (ср. «туга» в русской поэзии).',
        exercises: [
          { type: 'choice', prompt: 'Грусть', promptLang: 'ru', options: ['tuga', 'radost', 'strah', 'ljutnja'], answer: 0 },
          { type: 'choice', prompt: 'iznenađenje', promptLang: 'sr', options: ['удивление', 'отвращение', 'радость', 'тоска'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'radost', ru: 'радость' },
            { sr: 'tuga', ru: 'грусть' },
            { sr: 'strah', ru: 'страх' },
            { sr: 'ljutnja', ru: 'гнев' },
            { sr: 'gađenje', ru: 'отвращение' },
          ] },
          { type: 'blank', ru: 'Гнев сменился радостью.', before: '', after: ' je prešla u radost.', answer: 'Ljutnja', options: ['Ljutnja', 'Tuga', 'Strah', 'Gađenje'] },
          { type: 'build', ru: 'Я испытываю облегчение.', sr: 'Osećam olakšanje.', extra: ['strah', 'radost'] },
          { type: 'minimal-pair', ru: 'грусть (это же славянское слово)', options: ['tuga', 'truga'], answer: 0 },
        ],
      },
      {
        id: 's7u3l28',
        titleRu: 'Радость и воодушевление',
        titleSr: 'Radost',
        insight:
          '«Divno!» — от divo («чудо»): чудесно. «Kako lepo!» — универсальное «как здорово!». Воодушевление в сербском громче русского: «Sjajno!», «Vrhunski!», «Odlično!» — все три — одобрение высшей пробы.',
        exercises: [
          { type: 'choice', prompt: 'Какое слово — восклицание радости?', promptLang: 'ru', options: ['Divno!', 'Užasno!', 'Žao mi je.', 'Bojim se.'], answer: 0 },
          { type: 'choice', prompt: 'Kako lepo!', promptLang: 'sr', options: ['Как красиво!', 'Какой магазин!', 'Как далеко!', 'Какая жалость!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'divno', ru: 'чудесно' },
            { sr: 'sjajno', ru: 'блестяще' },
            { sr: 'odlično', ru: 'отлично' },
            { sr: 'vrhunski', ru: 'первоклассно' },
            { sr: 'srećno', ru: 'к счастью; счастливо' },
          ] },
          { type: 'blank', ru: 'Блестяще! Это именно то.', before: '', after: '! To je baš to.', answer: 'Sjajno', options: ['Sjajno', 'Žao', 'Užasno', 'Tuga'] },
          { type: 'transform', sr: 'Dobro je.', ru: 'Хорошо.', instruction: 'Усильте до воодушевления: «Отлично!»', options: ['Odlično je!', 'Dobro je.', 'Nije dobro.', 'Malo je dobro.'], answer: 0 },
          { type: 'build', ru: 'К счастью, всё кончилось хорошо.', sr: 'Srećno, sve se dobro završilo.', extra: ['žao', 'tuga'] },
        ],
      },
      {
        id: 's7u3l29',
        titleRu: 'Грусть и тоска',
        titleSr: 'Tuga i nostalgija',
        insight:
          '«Nedostajati» — скучать/не хватать: «Nedostaješ mi» — «по тебе скучаю» (букв. «ты мне недостаёшь»). Тоска по дому — «nostalgija» или «duša mi je na selu» («душа моя в деревне»). Русская «тоска» шире сербской — её делят tuga (печаль) и čežnja (томление).',
        exercises: [
          { type: 'choice', prompt: 'Я скучаю по тебе.', promptLang: 'ru', options: ['Nedostaješ mi.', 'Tugujem te.', 'Strahujem te.', 'Nedostajem ti.'], answer: 0 },
          { type: 'choice', prompt: 'Nedostaje mi more.', promptLang: 'sr', options: ['Я скучаю по морю.', 'Моря мне не хватает (воды).', 'Я боюсь моря.', 'Море мне мешает.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'nedostajati', ru: 'скучать, не хватать' },
            { sr: 'tugovati', ru: 'горевать' },
            { sr: 'čeznuti', ru: 'томиться' },
            { sr: 'nostalgija', ru: 'ностальгия' },
            { sr: 'melanholičan', ru: 'меланхоличный' },
          ] },
          { type: 'blank', ru: 'Мне не хватает твоей помощи.', before: '', after: ' mi tvoja pomoć.', answer: 'Nedostaje', options: ['Nedostaje', 'Tuguje', 'Boji', 'Smeta'] },
          { type: 'build', ru: 'Она горюет по отце.', sr: 'Ona tuguje za ocem.', extra: ['se', 'boji'] },
          { type: 'transform', sr: 'Tužan sam.', ru: 'Мне грустно.', instruction: 'Скажите о причине: «скучаю по дому»', options: ['Nedostaje mi kuća.', 'Bojim se kuće.', 'Ljutim se na kuću.', 'Smeta mi kuća.'], answer: 0 },
        ],
      },
      {
        id: 's7u3l30',
        titleRu: 'Страх и тревога',
        titleSr: 'Strah i briga',
        insight:
          'Разница важна: «bojim se» — испуг (страх), «brinem» — тревога, забота. «Brinem o deci» — «забочусь о детях». Если «brinem se» — «я переживаю». Русский «боюсь» иногда = сербское «mislim da ne» («боюсь, что не»).',
        exercises: [
          { type: 'choice', prompt: 'Я боюсь собак.', promptLang: 'ru', options: ['Bojim se pasa.', 'Brinem se pasa.', 'Ljutim se na pse.', 'Radujem se psima.'], answer: 0 },
          { type: 'choice', prompt: 'Brinem o tebi.', promptLang: 'sr', options: ['Я забочусь о тебе.', 'Я боюсь тебя.', 'Я злюсь на тебя.', 'Я скучаю по тебе.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bojim se', ru: 'боюсь' },
            { sr: 'brinem o', ru: 'забочусь о' },
            { sr: 'strah me je', ru: 'меня страшит' },
            { sr: 'uzbuđen sam', ru: 'я взволнован' },
            { sr: 'smiren', ru: 'спокойный' },
          ] },
          { type: 'blank', ru: 'Меня страшит высота.', before: '', after: ' me je visina.', answer: 'Strah', options: ['Strah', 'Radost', 'Briga', 'Ljutnja'] },
          { type: 'transform', sr: 'Bojim se ispita.', ru: 'Боюсь экзамена.', instruction: 'Смените на заботу: «переживаю из-за экзамена»', options: ['Brinem se zbog ispita.', 'Brinem o ispitu (слежу).', 'Radujem se ispitu.', 'Ljutim se na ispit.'], answer: 0 },
          { type: 'build', ru: 'Не бойся, всё будет хорошо.', sr: 'Ne boj se, sve će biti dobro.', extra: ['brini', 'ljuti'] },
        ],
      },
      {
        id: 's7u3l31',
        titleRu: 'Гнев и раздражение',
        titleSr: 'Ljutnja i nervoza',
        insight:
          '«Ljut sam» — я зол (от ljut «злой, острый» — как русское «лютый»!). «Nerviram se» — нервничаю, слабее ljutim se. Снять напряжение: «smej se» (посмейся), «polako» (полегче).',
        exercises: [
          { type: 'choice', prompt: 'Я зол на тебя.', promptLang: 'ru', options: ['Ljutim se na tebe.', 'Bojim se tebe.', 'Radujem se tebi.', 'Nedostaješ mi.'], answer: 0 },
          { type: 'choice', prompt: 'Nemoj da se nerviraš!', promptLang: 'sr', options: ['Не нервничай!', 'Не злись сильно!', 'Не смейся!', 'Не бойся!'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ljutim se', ru: 'злюсь' },
            { sr: 'nerviram se', ru: 'нервничаю' },
            { sr: 'ljut', ru: 'злой, лютый' },
            { sr: 'polako', ru: 'полегче, спокойно' },
            { sr: 'pusti to', ru: 'брось это (отмахнись)' },
          ] },
          { type: 'blank', ru: 'Он лютый человек.', before: 'On je ', after: ' čovek.', answer: 'ljut', options: ['ljut', 'tih', 'srećan', 'miran'] },
          { type: 'transform', sr: 'Ljut sam.', ru: 'Я зол.', instruction: 'Смягчите до «я раздражён»', options: ['Nerviram se.', 'Bojim se.', 'Radujem se.', 'Ljut sam jako.'], answer: 0 },
          { type: 'build', ru: 'Брось, не стоит злиться.', sr: 'Pusti, ne vredi ljutiti se.', extra: ['bojati', 'radovati'] },
        ],
      },
      {
        id: 's7u3l32',
        titleRu: 'Удивление',
        titleSr: 'Iznenađenje',
        insight:
          '«Čudo!» — чудо, «za čudo» — «на удивление». Удивление часто выражается риторикой: «Pa zar stvarno?» («да неужели?»), «Ko bi rekao!» («кто бы мог подумать!»), «Nije moguće!» («не может быть!»).',
        exercises: [
          { type: 'choice', prompt: 'Кто бы мог подумать!', promptLang: 'ru', options: ['Ko bi rekao!', 'Ko je rekao?', 'Šta si rekao!', 'Rekao bih!'], answer: 0 },
          { type: 'choice', prompt: 'Nije moguće!', promptLang: 'sr', options: ['Не может быть!', 'Всё возможно.', 'Ничего нельзя.', 'Можно и так.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'čudo', ru: 'чудо' },
            { sr: 'za čudo', ru: 'на удивление' },
            { sr: 'ko bi rekao', ru: 'кто бы подумал' },
            { sr: 'nije moguće', ru: 'не может быть' },
            { sr: 'zaista?', ru: 'неужели?' },
          ] },
          { type: 'blank', ru: 'На удивление, всё прошло гладко.', before: '', after: ', sve je prošlo glatko.', answer: 'Za čudo', options: ['Za čudo', 'Nije moguće', 'Ko bi rekao', 'Čudo'] },
          { type: 'transform', sr: 'To je iznenađujuće.', ru: 'Это удивительно.', instruction: 'Скажите восклицанием: «Не может быть!»', options: ['Nije moguće!', 'Moguće je.', 'Čudo je moguće.', 'Ko bi rekao moguće.'], answer: 0 },
          { type: 'build', ru: 'Неужели правда?', sr: 'Zaista je istina?', extra: ['čudo', 'moguće'] },
        ],
      },
      {
        id: 's7u3l33',
        titleRu: 'Коннотации: дом или домик?',
        titleSr: 'Kuća ili kućica?',
        insight:
          'Сербские деминутивы работают как русские: kuća (дом) → kućica (домик, ласково). Суффиксы -ić, -če, -ka, -ica. Но есть ловушки: «dečak» (мальчик) — не деминутив, а норма; «devojčica» (девочка) — от devojka.',
        exercises: [
          { type: 'choice', prompt: 'Домик (ласково)', promptLang: 'ru', options: ['kućica', 'kuća', 'kučica', 'kućka'], answer: 0 },
          { type: 'choice', prompt: 'devojčica', promptLang: 'sr', options: ['девочка', 'девушка', 'жена', 'бабушка'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kuća — kućica', ru: 'дом — домик' },
            { sr: 'pas — psе', ru: 'пёс — пёсик (шутл.)' },
            { sr: 'devojka — devojčica', ru: 'девушка — девочка' },
            { sr: 'kafa — kafica', ru: 'кофе — кофеёк' },
            { sr: 'grad — gradić', ru: 'город — городок' },
          ] },
          { type: 'blank', ru: 'Городок у моря.', before: '', after: ' pored mora.', answer: 'Gradić', options: ['Gradić', 'Grad', 'Gradina', 'Kućica'] },
          { type: 'morpheme-build', ru: 'городок (уменьш.)', morphemes: ['grad', 'ić'], extra: ['če', 'ka'], word: 'gradić' },
          { type: 'transform', sr: 'Kuća je mala.', ru: 'Дом маленький.', instruction: 'Скажите ласково: «домик»', options: ['Kućica je mala.', 'Kuća je velika.', 'Kučica je mala.', 'Kućica je velika.'], answer: 0 },
        ],
      },
      {
        id: 's7u3l34',
        titleRu: 'Оценочные суффиксы',
        titleSr: 'Sufiksi sa ocenom',
        insight:
          '«-aš» в разговоре часто уничижителен: «novinaš» (новостник-пустомеля), «seljak» (крестьянин → простак). «-ica» может быть ласковым или уничижительным: «baš balerina» (сарказм «еще балерина»). Суффикс несёт оценку до смысла.',
        exercises: [
          { type: 'choice', prompt: 'Уничижительный оттенок обычно несёт суффикс…', promptLang: 'ru', options: ['-aš (в разг. речи)', '-ost', '-anje', '-stvo'], answer: 0 },
          { type: 'choice', prompt: 'On je pravi seljak.', promptLang: 'sr', options: ['Он настоящий простак.', 'Он настоящий крестьянин (профессия).', 'Он из села и умный.', 'Он сельский житель с гордостью.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'seljak', ru: 'крестьянин → простак' },
            { sr: 'novinaš', ru: 'пустомеля (разг.)' },
            { sr: 'baš balerina', ru: '«ещё балерина» (сарказм)' },
            { sr: 'moja mala', ru: '«моя малышка» (ласка)' },
            { sr: 'stara priča', ru: '«старая песня» (надоело)' },
          ] },
          { type: 'blank', ru: '«Это же балерина!» (сарказм)', before: 'Pa ', after: ' balerina!', answer: 'baš', options: ['baš', 'nije', 'velika', 'mala'] },
          { type: 'choice', prompt: 'Что означает «To je stara priča»?', promptLang: 'ru', options: ['Это уже надоело/известно.', 'Это старый рассказ (книга).', 'Это длинная песня.', 'Это новая история.'], answer: 0 },
          { type: 'transform', sr: 'On je prost čovek.', ru: 'Он простой человек.', instruction: 'Скажите оценочно-разговорное: «простак»', options: ['On je pravi seljak.', 'On je seljak po zanimanju.', 'On je komplikovan čovek.', 'On je gradski čovek.'], answer: 0 },
        ],
      },
      {
        id: 's7u3l35',
        titleRu: 'Эмоции в глаголах: svideti se, smetati',
        titleSr: 'Glagoli emocija',
        insight:
          '«Svideti se» (понравиться) — дательный конструкт: «Sviđa mi se» — «мне нравится» (букв. «нравится мне»). «Smetati» — мешать/раздражать: «Smeta mi» — «мне мешает/не нравится». Оба — зеркало русского «нравиться/мешать».',
        exercises: [
          { type: 'choice', prompt: 'Мне нравится этот град.', promptLang: 'ru', options: ['Sviđa mi se ovaj grad.', 'Volim mi ovaj grad.', 'Radujem se ovom gradu.', 'Nedostaje mi grad.'], answer: 0 },
          { type: 'choice', prompt: 'Smeta mi buka.', promptLang: 'sr', options: ['Мне мешает шум.', 'Мне нравится шум.', 'Я боюсь шума.', 'Шум мне не нужен.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'sviđati se', ru: 'нравиться' },
            { sr: 'smetati', ru: 'мешать, раздражать' },
            { sr: 'dosaditi', ru: 'надоесть' },
            { sr: 'žao mi je', ru: 'мне жаль' },
            { sr: 'drago mi je', ru: 'мне радостно' },
          ] },
          { type: 'blank', ru: 'Мне надоел этот фильм.', before: '', after: ' mi je ovaj film.', answer: 'Dosadio', options: ['Dosadio', 'Svideo', 'Smetao', 'Drag'] },
          { type: 'transform', sr: 'Ovaj film je dobar.', ru: 'Этот фильм хороший.', instruction: 'Скажите через эмоцию: «Мне нравится»', options: ['Sviđa mi se ovaj film.', 'Smeta mi ovaj film.', 'Dosadila mi je kuća.', 'Žao mi je filma.'], answer: 0 },
          { type: 'build', ru: 'Мне радостно, что ты здесь.', sr: 'Drago mi je da si tu.', extra: ['žao', 'smetа'] },
        ],
      },
      {
        id: 's7u3l36',
        titleRu: 'Эмоциональные выкрики',
        titleSr: 'Emocionalni uzvici',
        insight:
          'Живые маркеры: «Joj!» (ой!), «Ajme!» (ах/увы), «Uf!» (уф), «Jao!» (ого/ай). «Brate!» (брат!) — универсальное обращение-восклицание, как русское «мужик/братан». Они делают речь естественной.',
        exercises: [
          { type: 'choice', prompt: 'Уф, как жарко!', promptLang: 'ru', options: ['Uf, kako je vruće!', 'Joj, kako je hladno!', 'Ajme, kako pada!', 'Brate, kako ide?'], answer: 0 },
          { type: 'choice', prompt: 'Ajme, propustio sam autobus!', promptLang: 'sr', options: ['Увы, я пропустил автобус!', 'Ура, автобус пришёл!', 'Ой, какой автобус?', 'Брат, где автобус?'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'joj', ru: 'ой' },
            { sr: 'ajme', ru: 'увы, ах' },
            { sr: 'uf', ru: 'уф' },
            { sr: 'jao', ru: 'ого, ай' },
            { sr: 'brate', ru: 'братан (обращение)' },
          ] },
          { type: 'blank', ru: 'Ой, я уронил телефон!', before: '', after: ', ispustio sam telefon!', answer: 'Joj', options: ['Joj', 'Ura', 'Divno', 'Tačno'] },
          { type: 'choice', prompt: 'Какой выкрик выражает УСТАЛОСЬ/облегчение?', promptLang: 'ru', options: ['Uf!', 'Joj!', 'Ajme!', 'Brate!'], answer: 0 },
          { type: 'transform', sr: 'Bio sam u velikom problemu.', ru: 'Я был в большой проблеме.', instruction: 'Добавьте восклицание «увы» в начало', options: ['Ajme, bio sam u velikom problemu.', 'Ura, bio sam u problemu.', 'Divno, problem!', 'Joj, kako dobro!'], answer: 0 },
        ],
      },
      {
        id: 's7u3l37',
        titleRu: 'Переносные значения эмоций',
        titleSr: 'Prenesena značenja',
        insight:
          '«Srce» (сердце) — центр смелости и любви: «imati srce» (быть смелым), «slomljeno srce» (разбитое сердце). «Duša» (душа) — глубина: «od sve duše» (от всей души). Эти образы совпадают с русскими — когнаты работают за вас.',
        exercises: [
          { type: 'choice', prompt: 'Он от всей души благодарит.', promptLang: 'ru', options: ['On zahvaljuje od sve duše.', 'On zahvaljuje od srca do duše.', 'On se boji duše.', 'Duša mu je zahvalna.'], answer: 0 },
          { type: 'choice', prompt: 'Slomljeno srce.', promptLang: 'sr', options: ['Разбитое сердце.', 'Смелое сердце.', 'Больное сердце (мед.).', 'Доброе сердце.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'imati srce', ru: 'иметь смелость' },
            { sr: 'slomljeno srce', ru: 'разбитое сердце' },
            { sr: 'od sve duše', ru: 'от всей души' },
            { sr: 'lak srca', ru: 'лёгкий душой' },
            { sr: 'teško na srcu', ru: 'тяжело на сердце' },
          ] },
          { type: 'blank', ru: 'Тяжело на сердце после новостей.', before: '', after: ' mi je posle vesti.', answer: 'Teško', options: ['Teško', 'Lako', 'Slomljeno', 'Drago'] },
          { type: 'build', ru: 'Он смелый: у него есть сердце.', sr: 'On je hrabar: ima srce.', extra: ['dušu', 'strah'] },
          { type: 'transform', sr: 'On je tužan.', ru: 'Он грустный.', instruction: 'Скажите метафорой: «ему тяжело на сердце»', options: ['Teško mu je na srcu.', 'Lako mu je na srcu.', 'Ima slomljeno srce od hrabrosti.', 'Duša mu je laka.'], answer: 0 },
        ],
      },
      {
        id: 's7u3l38',
        titleRu: 'Тренировка: выразить эмоцию',
        titleSr: 'Vežba: izraziti emociju',
        insight:
          'Проверьте цепочку: назвать (tuga, radost) → выразить (bojim se, sviđa mi se) → смягчить/усилить (malo, baš, strahovito) → воскликнуть (joj, ajme, uf). Эмоция в сербском живёт на всех ярусах.',
        exercises: [
          { type: 'transform', sr: 'Film je dobar.', ru: 'Фильм хороший.', instruction: 'Скажите эмоцией: «Мне нравится фильм»', options: ['Sviđa mi se film.', 'Smeta mi film.', 'Bojim se filma.', 'Dosadila mi je kuća.'], answer: 0 },
          { type: 'transform', sr: 'On je umoran.', ru: 'Он устал.', instruction: 'Скажите заботой: «Я переживаю за него»', options: ['Brinem o njemu.', 'Bojim se njega.', 'Ljutim se na njega.', 'Nedostaje mi on.'], answer: 0 },
          { type: 'choice', prompt: '«Немного расстроен» — самое мягкое выражение?', promptLang: 'ru', options: ['malo sam tužan', 'užasno sam tužan', 'strašno mi je teško', 'potpuno sam slomljen'], answer: 0 },
          { type: 'blank', ru: 'Увы, не получилось.', before: '', after: ', nije uspelo.', answer: 'Ajme', options: ['Ajme', 'Sjajno', 'Tačno', 'Divno'] },
          { type: 'match', pairs: [
            { sr: 'sviđa mi se', ru: 'мне нравится' },
            { sr: 'bojim se', ru: 'боюсь' },
            { sr: 'ljutim se', ru: 'злюсь' },
            { sr: 'brinem o', ru: 'забочусь о' },
            { sr: 'nedostaješ mi', ru: 'скучаю по тебе' },
          ] },
          { type: 'build', ru: 'Неужели ты прав?!', sr: 'Zaista si u pravu?!', extra: ['joj', 'ajme'] },
        ],
      },
      {
        id: 's7u3l39',
        titleRu: 'Обзор: эмоции и коннотации',
        titleSr: 'Pregled: emocije',
        insight:
          'Итог темы: эмоции — словами (radost, tuga), глаголами (bojim se, sviđa mi se), выкриками (joj, ajme) и метафорами (teško na srcu). Коннотации — в суффиксах (-ić ласково, -aš уничижительно). Сербский эмоционален — пользуйтесь этим.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'tuga', ru: 'грусть' },
            { sr: 'ljutnja', ru: 'гнев' },
            { sr: 'sviđati se', ru: 'нравиться' },
            { sr: 'smetati', ru: 'мешать' },
            { sr: 'nedostajati', ru: 'скучать' },
            { sr: 'kućica', ru: 'домик' },
            { sr: 'od sve duše', ru: 'от всей души' },
          ] },
          { type: 'choice', prompt: 'Какое слово НЕ эмоция?', promptLang: 'ru', options: ['primer', 'tuga', 'strah', 'ljutnja'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi tačan glagol: «___ mi je ovaj film» (нравится)', promptLang: 'sr', options: ['Sviđa', 'Smeta', 'Boji', 'Ljuti'], answer: 0 },
          { type: 'blank', ru: 'Пёсик (ласково-шутливо)', before: 'Moj ', after: '.', answer: 'pse', options: ['pse', 'pas', 'psić', 'kućica'] },
          { type: 'build', ru: 'Мне жаль, что ты уходишь.', sr: 'Žao mi je što odlaziš.', extra: ['drago', 'sviđa'] },
          { type: 'transform', sr: 'On je hrabar.', ru: 'Он смелый.', instruction: 'Скажите метафорой с сердцем', options: ['On ima srce.', 'On ima strah.', 'Njemu je teško na srcu.', 'Njegovo srce je slomljeno.'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 's7u4',
    titleRu: 'Гипотетика',
    titleSr: 'Hipotetika',
    icon: 'Brain',
    color: '',
    colorDeep: '',
    tips: [
      {
        heading: 'Kondicional II: би + прошедшее',
        paragraphs: [
          'Второй кондиционал строится как русский: bih/bi/bismo/biste/bi + perfekt (l-participle): «Bio bih otišao» — «я бы ушёл». Это ирреальность: действие, которое не произошло.',
          '«Da + perfekt» выражает сожаление: «Da sam znao!» — «Знал бы я!» (= не знал). «Kad bi» — «если бы / когда бы»: «Kad bi samo imao vremena» — «Если бы только было время».',
        ],
        examples: [
          { sr: 'Bio bih otišao ranije.', ru: 'Я бы ушёл раньше.' },
          { sr: 'Da sam znao, ne bih došao.', ru: 'Знай я — не пришёл бы.' },
          { sr: 'Kad bi samo imao vremena!', ru: 'Если бы только было время!' },
        ],
      },
      {
        heading: 'Условные периоды',
        paragraphs: [
          'Реальное условие: ako + prezent → prezent/futur («Ako ima vremena, dolazi»). Ирреальное: ako bi + perfekt → bi + perfekt («Ako bi imao vremena, bio bi došao»).',
          'Предположение о прошлом: «mora da je» (должно быть, что), «verovatno je» (наверное), «sigurno je» (точно). Это не кондиционал, но та же логика «не знаю — думаю».',
        ],
        examples: [
          { sr: 'Ako bude lepo, idemo.', ru: 'Если будет хорошо — пойдём.' },
          { sr: 'Ako bi imao vremena, došao bi.', ru: 'Будь у него время — пришёл бы.' },
          { sr: 'Mora da je zaboravio.', ru: 'Должно быть, забыл.' },
        ],
      },
    ],
    lessons: [
      {
        id: 's7u4l40',
        titleRu: 'Kondicional II: би + прошедшее',
        titleSr: 'Kondicional II',
        insight:
          'Сербский второй кондиционал — прямая калька славянской логики: би + причастие (Bio bih otišao — «был бы ушедший»). Как и в русском, начинается с «бы», но частица bi неизменна: ja bih, ti bi, on bi, mi bismo.',
        exercises: [
          { type: 'choice', prompt: 'Я бы пошёл, если бы мог.', promptLang: 'ru', options: ['Išao bih, kad bih mogao.', 'Idem bih, kad mogu.', 'Išao sam, kad sam mogao.', 'Ići bih, kad bih.'], answer: 0 },
          { type: 'choice', prompt: 'Ona bi došla ranije.', promptLang: 'sr', options: ['Она бы пришла раньше.', 'Она придёт раньше.', 'Она приходила раньше.', 'Она придёт, если раньше.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bih', ru: 'я бы' },
            { sr: 'bi', ru: 'ты/он бы' },
            { sr: 'bismo', ru: 'мы бы' },
            { sr: 'biste', ru: 'вы бы' },
            { sr: 'bio bih', ru: 'я бы был/сделал' },
          ] },
          { type: 'blank', ru: 'Мы бы с радостью пришли.', before: '', after: ' smo rado došli.', answer: 'Došli bismo', options: ['Došli bismo', 'Dolazimo', 'Došli smo', 'Doći bismo'] },
          { type: 'build', ru: 'Я бы на твоём месте помолчал.', sr: 'Na tvom mestu, ja bih ćutao.', extra: ['ćutim', 'sam'] },
          { type: 'transform', sr: 'Nisam išao.', ru: 'Я не пошёл.', instruction: 'Скажите ирреально: «Я бы пошёл»', options: ['Išao bih.', 'Idem.', 'Išao sam.', 'Ići ću.'], answer: 0 },
        ],
      },
      {
        id: 's7u4l41',
        titleRu: 'Сожаление: da sam znao!',
        titleSr: 'Žaljenje: da sam znao!',
        insight:
          '«Da + perfekt» — формула сожаления: «Da sam znao!» — «Знал бы я!» (а не знал). Часто в паре с кондиционалом: «Da sam znao, ne bih došao» — «Знай я — не пришёл бы». Русская структура та же — дельта нулевая.',
        exercises: [
          { type: 'choice', prompt: 'Знал бы я!', promptLang: 'ru', options: ['Da sam znao!', 'Znao sam!', 'Znao bih!', 'Da znam!'], answer: 0 },
          { type: 'choice', prompt: 'Da sam imao vremena, pomogao bih.', promptLang: 'sr', options: ['Будь у меня время — помог бы.', 'Я имел время и помог.', 'Я помогу, если будет время.', 'У меня было время.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'da sam znao', ru: 'знал бы я (а не знал)' },
            { sr: 'da sam imao', ru: 'будь у меня (а не было)' },
            { sr: 'da nisam rekao', ru: 'не говори я (а сказал)' },
            { sr: 'škoda što', ru: 'жаль, что' },
            { sr: 'krivo mi je', ru: 'мне обидно/жаль' },
          ] },
          { type: 'blank', ru: 'Жаль, что не пришёл.', before: '', after: ' što nisi došao.', answer: 'Škoda', options: ['Škoda', 'Da', 'Kad', 'Znao'] },
          { type: 'build', ru: 'Знай я — давно бы ушёл.', sr: 'Da sam znao, davno bih otišao.', extra: ['idem', 'ću'] },
          { type: 'transform', sr: 'Nisam znao. Došao sam.', ru: 'Не знал. Пришёл.', instruction: 'Соедините: «Знай я — не пришёл бы»', options: ['Da sam znao, ne bih došao.', 'Znao sam, pa došao.', 'Da znam, doći ću.', 'Ne znam da li bih došao.'], answer: 0 },
        ],
      },
      {
        id: 's7u4l42',
        titleRu: 'Шта би било кад би…',
        titleSr: 'Šta bi bilo kad bi…',
        insight:
          '«Šta bi bilo kad bi...?» — «Что было бы, если бы…?» — ворота в гипотетический мир. Ответ — kondicional II: «Kad bi bilo lepo, išli bismo» — «Если бы было хорошо, пошли бы». Вопрос о несбывшемся — любимый приём сербской поэзии.',
        exercises: [
          { type: 'choice', prompt: 'Что было бы, если бы я выиграл?', promptLang: 'ru', options: ['Šta bi bilo kad bih pobedio?', 'Šta je bilo kad sam pobedio?', 'Šta biće kad pobedim?', 'Šta bilo pobeda?'], answer: 0 },
          { type: 'choice', prompt: 'Kad bi bilo lepo, išli bismo.', promptLang: 'sr', options: ['Если бы было хорошо, пошли бы.', 'Когда было хорошо, мы шли.', 'Если будет хорошо, пойдём.', 'Было хорошо; мы пошли.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'šta bi bilo', ru: 'что было бы' },
            { sr: 'kad bi', ru: 'если бы' },
            { sr: 'iščeznuti', ru: 'исчезнуть' },
            { sr: 'u tom slučaju', ru: 'в том случае' },
            { sr: 'sanjarenje', ru: 'мечтание' },
          ] },
          { type: 'blank', ru: 'Если бы я был молод…', before: '', after: ' sam bio mlad...', answer: 'Kad bih', options: ['Kad bih', 'Kad sam', 'Ako sam', 'Šta bih'] },
          { type: 'build', ru: 'В том случае я бы согласился.', sr: 'U tom slučaju, ja bih pristao.', extra: ['sam', 'ću'] },
          { type: 'transform', sr: 'Nema para. Ne idemo.', ru: 'Нет денег. Не идём.', instruction: 'Сделайте гипотезу: «Если бы были деньги»', options: ['Kad bi bilo para, išli bismo.', 'Kad budu pare, idemo.', 'Bilo je para, išli smo.', 'Šta je bilo para?'], answer: 0 },
        ],
      },
      {
        id: 's7u4l43',
        titleRu: 'Желания: kad bi samo…',
        titleSr: 'Želje: kad bi samo…',
        insight:
          '«Samo» после «kad bi» усиливает тоску по несбывшемуся: «Kad bi samo imao vremena!» — «Если бы только было время!». «Da barem...» — «хотя бы»: «Da barem dođe» — «Хотя бы пришёл». Сербское желание грамматически — та же ирреальность.',
        exercises: [
          { type: 'choice', prompt: 'Если бы только он приехал!', promptLang: 'ru', options: ['Kad bi samo došao!', 'Kad samo dolazi!', 'Ako samo dođe.', 'Da sam došao!'], answer: 0 },
          { type: 'choice', prompt: 'Da barem imam jedan dan odmora.', promptLang: 'sr', options: ['Хотя бы один день отдыха (а его нет).', 'У меня есть один день отдыха.', 'Дайте хоть день — возьму.', 'Если будет день, отдохну.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'kad bi samo', ru: 'если бы только' },
            { sr: 'da barem', ru: 'хотя бы' },
            { sr: 'samo da', ru: 'только бы' },
            { sr: 'kamo sreće', ru: 'если бы повезло' },
            { sr: 'o, kad bi', ru: 'о, если бы' },
          ] },
          { type: 'blank', ru: 'Хотя бы раз в жизни!', before: '', after: ' jednom u životu!', answer: 'Da barem', options: ['Da barem', 'Kad sam', 'Ako', 'Znao sam'] },
          { type: 'build', ru: 'Если бы только погода была лучше!', sr: 'Kad bi samo vreme bilo bolje!', extra: ['bilo', 'jeste'] },
          { type: 'transform', sr: 'Hoću da odmorim.', ru: 'Хочу отдохнуть.', instruction: 'Скажите тоску: «Если бы только отдохнуть!»', options: ['Kad bi samo odmoriti!', 'Hoću barem odmoriti.', 'Odmoriću se.', 'Da sam odmorio.'], answer: 0 },
        ],
      },
      {
        id: 's7u4l44',
        titleRu: 'Совет задним числом',
        titleSr: 'Savet unazad',
        insight:
          '«Trebalo bi da si...» — «Следовало бы тебе…» — совет о несбывшемся. Классика: «Trebalo bi da si ranije krenuo» — «Надо было выйти раньше». Укор мягкий: косвенная речь + кондиционал снимают обвинение.',
        exercises: [
          { type: 'choice', prompt: 'Надо было раньше звонить.', promptLang: 'ru', options: ['Trebalo bi da si ranije zvao.', 'Treba da zoveš ranije.', 'Zvao si ranije.', 'Zovi ranije!'], answer: 0 },
          { type: 'choice', prompt: 'Trebalo bi da si pazio.', promptLang: 'sr', options: ['Следовало бы быть внимательнее (а не был).', 'Будь внимателен.', 'Ты внимателен.', 'Нужно будет следить.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'trebalo bi da si', ru: 'следовало бы (прошл.)' },
            { sr: 'mogao si da', ru: 'мог бы ты (упрёк)' },
            { sr: 'nisam morao da', ru: 'не нужно было' },
            { sr: 'bolje bi ti bilo da', ru: 'тебе бы лучше' },
            { sr: 'zašto nisi', ru: 'почему не' },
          ] },
          { type: 'blank', ru: 'Почему ты не сказал раньше?', before: '', after: ' ranije nisi rekao?', answer: 'Zašto', options: ['Zašto', 'Trebalo', 'Kad bi', 'Da barem'] },
          { type: 'transform', sr: 'Nisi pazio. Desila se nezgoda.', ru: 'Не следил. Приключилась неприятность.', instruction: 'Скажите совет задним числом', options: ['Trebalo bi da si pazio.', 'Pazi od sada!', 'Pazio si dobro.', 'Pazićeš.'], answer: 0 },
          { type: 'build', ru: 'Тебе бы лучше молчать.', sr: 'Bolje bi ti bilo da ćutiš.', extra: ['govoriš', 'si'] },
        ],
      },
      {
        id: 's7u4l45',
        titleRu: 'Условные периоды: ako bude',
        titleSr: 'Uslovni periodi',
        insight:
          'Реальное условие будущего: «ako bude» + futur II или prezent: «Ako bude lepo, ići ćemo» — «Если будет хорошо, пойдём». Ирреальное: «ako bi» + кондиционал II. Разница — между планом и мечтой.',
        exercises: [
          { type: 'choice', prompt: 'Если будет хорошая погода, пойдём.', promptLang: 'ru', options: ['Ako bude lepo vreme, ići ćemo.', 'Ako je lepo vreme, idemo.', 'Ako bi bilo lepo, išli bismo.', 'Bilo je lepo, pa smo išli.'], answer: 0 },
          { type: 'choice', prompt: 'Ako budeš imao vremena, pozovi me.', promptLang: 'sr', options: ['Если будет время, позвони мне.', 'Если бы было время, позвонил бы.', 'Когда было время, звонил.', 'Время позвонит тебе.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'ako bude', ru: 'если будет (реально)' },
            { sr: 'ako bi bilo', ru: 'если бы было (ирреально)' },
            { sr: 'pod uslovom da', ru: 'при условии, что' },
            { sr: 'u slučaju da', ru: 'в случае, если' },
            { sr: 'osim ako', ru: 'если только не' },
          ] },
          { type: 'blank', ru: 'При условии, что всё будет готово.', before: '', after: ' da sve bude gotovo.', answer: 'Pod uslovom', options: ['Pod uslovom', 'Ako bi', 'Kad bi samo', 'Da barem'] },
          { type: 'build', ru: 'В случае дождя останемся дома.', sr: 'U slučaju kiše, ostajemo kod kuće.', extra: ['ako bude', 'izađemo'] },
          { type: 'transform', sr: 'Ići ćemo ako bude lepo.', ru: 'Пойдём, если будет хорошо.', instruction: 'Сделайте ирреальным: «Если бы было хорошо»', options: ['Išli bismo ako bi bilo lepo.', 'Idemo ako je lepo.', 'Ići ćemo ako bude lepo.', 'Bilo je lepo, išli smo.'], answer: 0 },
        ],
      },
      {
        id: 's7u4l46',
        titleRu: 'Будущее в прошлом',
        titleSr: 'Futur u prošlosti',
        insight:
          '«Trebalo je da dođe» — «он должен был прийти (по плану того момента)». Это будущее, виденное из прошлого: «Rekao je da će doći» — «Сказал, что придёт». Сербский, как русский, сохраняет исходную перспективу речи.',
        exercises: [
          { type: 'choice', prompt: 'Он должен был прийти в шесть.', promptLang: 'ru', options: ['Trebalo je da dođe u šest.', 'Dolazi u šest.', 'Došao je u šest.', 'Doći će u šest.'], answer: 0 },
          { type: 'choice', prompt: 'Rekao je da će doći.', promptLang: 'sr', options: ['Сказал, что придёт.', 'Сказал, что пришёл.', 'Говорит, что придёт.', 'Скажет, что пришёл.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'trebalo je da', ru: 'должно было' },
            { sr: 'rekao je da će', ru: 'сказал, что будет' },
            { sr: 'mislio je da će', ru: 'думал, что будет' },
            { sr: 'planirao je da', ru: 'планировал' },
            { sr: 'nisam znao da će', ru: 'не знал, что будет' },
          ] },
          { type: 'blank', ru: 'Я не знал, что он придёт.', before: 'Nisam znao da ', after: ' doći.', answer: 'će', options: ['će', 'je došao', 'dolazi', 'bi došao'] },
          { type: 'build', ru: 'Она планировала позвонить.', sr: 'Ona je planirala da pozove.', extra: ['pozvala', 'bi'] },
          { type: 'transform', sr: 'Doći će sutra.', ru: 'Он придёт завтра.', instruction: 'Передайте как речь в прошлом: «Он сказал, что придёт»', options: ['Rekao je da će doći sutra.', 'Rekao je da je došao sutra.', 'Kaže da će doći sutra.', 'Rekao je doći sutra.'], answer: 0 },
        ],
      },
      {
        id: 's7u4l47',
        titleRu: 'Мягкие просьбы: bih li mogao',
        titleSr: 'Ljubazne molbe',
        insight:
          'Вежливая просьба строится на кондиционале: «Bih li mogao...?» — «Мог бы я…?», «Možete li da...» — «Не могли бы вы…». Чем больше гипотетики, тем мягче просьба: «Da li biste bili ljubazni da...» — вежливейшая форма.',
        exercises: [
          { type: 'choice', prompt: 'Мог бы я попросить?', promptLang: 'ru', options: ['Bih li mogao da pitam?', 'Mogu da pitam?', 'Pitam li?', 'Da li pitam?'], answer: 0 },
          { type: 'choice', prompt: 'Da li biste bili ljubazni da pomognete?', promptLang: 'sr', options: ['Будьте добры, помогите (вежл.).', 'Вы любезно помогли?', 'Помогите или нет?', 'Будьте любезны помочь завтра.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'bih li mogao', ru: 'мог бы я' },
            { sr: 'možete li da', ru: 'не могли бы вы' },
            { sr: 'biste li bili ljubazni', ru: 'будьте добры' },
            { sr: 'da li bih smeo', ru: 'можно ли мне' },
            { sr: 'izvolite', ru: 'пожалуйста (прошу)' },
          ] },
          { type: 'blank', ru: 'Не могли бы вы закрыть окно?', before: '', after: ' da zatvorite prozor?', answer: 'Možete li', options: ['Možete li', 'Zatvorite', 'Zatvarate', 'Jeste li'] },
          { type: 'build', ru: 'Будьте добры, повторите.', sr: 'Bili biste ljubazni da ponovite.', extra: ['ponavljate', 'molim'] },
          { type: 'transform', sr: 'Daj mi sol.', ru: 'Дай мне соль.', instruction: 'Сделайте вежливо: «Не могли бы вы…»', options: ['Možete li da mi date sol?', 'Dajte mi sol odmah.', 'Dajem ti so.', 'Da li si sol?'], answer: 0 },
        ],
      },
      {
        id: 's7u4l48',
        titleRu: 'Предположение о прошлом',
        titleSr: 'Pretpostavka o prošlosti',
        insight:
          '«Mora da je zaboravio» — «должно быть, забыл» (почти уверен). «Verovatno je zaboravio» — «наверное, забыл» (нейтрально). «Možda je zaboravio» — «может, забыл» (сомнение). Шкала та же, что для будущего, но с перфектом.',
        exercises: [
          { type: 'choice', prompt: 'Должно быть, он забыл.', promptLang: 'ru', options: ['Mora da je zaboravio.', 'Mora da zaboravi.', 'Zaboravio je mora.', 'Morao je zaboraviti.'], answer: 0 },
          { type: 'choice', prompt: 'Verovatno je već otišla.', promptLang: 'sr', options: ['Наверное, уже ушла.', 'Она обязана уйти.', 'Уйдёт вероятно завтра.', 'Она должна была уйти.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'mora da je', ru: 'должно быть (уверен)' },
            { sr: 'verovatno je', ru: 'наверное' },
            { sr: 'možda je', ru: 'может быть' },
            { sr: 'sigurno je', ru: 'точно' },
            { sr: 'teško da je', ru: 'вряд ли' },
          ] },
          { type: 'blank', ru: 'Вряд ли он знал.', before: '', after: ' je znao.', answer: 'Teško da', options: ['Teško da', 'Mora da', 'Sigurno', 'Verovatno'] },
          { type: 'transform', sr: 'Zaboravio je.', ru: 'Он забыл.', instruction: 'Скажите предположением: «Должно быть, забыл»', options: ['Mora da je zaboravio.', 'Zaboraviće sigurno.', 'Zaboravio je mora.', 'Verovatno zaboravlja.'], answer: 0 },
          { type: 'build', ru: 'Может, она уже спит.', sr: 'Možda već spava.', extra: ['mora', 'sigurno'] },
        ],
      },
      {
        id: 's7u4l49',
        titleRu: 'Гипотетика в споре',
        titleSr: 'Hipotetika u raspravi',
        insight:
          'Гипотетика — инструмент аргументации: «A šta ako bih...?» («а что, если бы я…?»), «zamisli da...» («представь, что…»), «pod pretpostavkom da...» («при допущении, что…»). Спор о несбывшемся требует второго кондиционала.',
        exercises: [
          { type: 'choice', prompt: 'А что, если бы я согласился?', promptLang: 'ru', options: ['A šta ako bih pristao?', 'A šta ako pristajem?', 'Ako budem pristao?', 'Šta sam pristao?'], answer: 0 },
          { type: 'choice', prompt: 'Zamisli da imaš milion.', promptLang: 'sr', options: ['Представь, что у тебя миллион.', 'Миллион тебе снится.', 'Ты миллионер.', 'Дай миллион.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'a šta ako bi', ru: 'а что, если бы' },
            { sr: 'zamisli da', ru: 'представь, что' },
            { sr: 'pod pretpostavkom da', ru: 'при допущении, что' },
            { sr: 'u najgorem slučaju', ru: 'в худшем случае' },
            { sr: 'najverovatnije', ru: 'наиболее вероятно' },
          ] },
          { type: 'blank', ru: 'Представь, что ты ошибся.', before: '', after: ' da si se prevario.', answer: 'Zamisli', options: ['Zamisli', 'Ako', 'Šta', 'Da li'] },
          { type: 'build', ru: 'В худшем случае вернёмся домой.', sr: 'U najgorem slučaju, vraćamo se kući.', extra: ['najboljem', 'izlazimo'] },
          { type: 'transform', sr: 'Pristajem. Šta onda?', ru: 'Соглашаюсь. Что тогда?', instruction: 'Сделайте гипотезой: «А что, если бы я согласился?»', options: ['A šta ako bih pristao?', 'Šta pristajem?', 'Ako pristajem, šta?', 'Šta je pristao?'], answer: 0 },
        ],
      },
      {
        id: 's7u4l50',
        titleRu: 'Тренировка: би-сеть',
        titleSr: 'Vežba: mreža bi-ja',
        insight:
          'Соберите всё: сожаление (da sam), желание (kad bi samo), совет (trebalo bi da si), предположение (mora da je), вежливая просьба (bih li mogao). Одна частица bi — пять разных смыслов, контекст решает.',
        exercises: [
          { type: 'transform', sr: 'Nisam znao.', ru: 'Я не знал.', instruction: 'Сожаление: «Знал бы я!»', options: ['Da sam znao!', 'Znam ja.', 'Znao sam.', 'Bi znao!'], answer: 0 },
          { type: 'transform', sr: 'Hoću da odmorim.', ru: 'Хочу отдохнуть.', instruction: 'Желание: «Если бы только отдохнуть!»', options: ['Kad bi samo odmoriti!', 'Odmoriću.', 'Hoću barem odmoriti.', 'Odmorio sam.'], answer: 0 },
          { type: 'choice', prompt: 'Вежливая просьба: «___ pomognete?»', promptLang: 'ru', options: ['Možete li da', 'Morate', 'Hoćete', 'Zaboravite da'], answer: 0 },
          { type: 'blank', ru: 'Должно быть, он уже дома.', before: '', after: ' je već kod kuće.', answer: 'Mora da', options: ['Mora da', 'Da sam', 'Kad bi', 'Trebalo'] },
          { type: 'match', pairs: [
            { sr: 'da sam znao', ru: 'знал бы я' },
            { sr: 'kad bi samo', ru: 'если бы только' },
            { sr: 'trebalo bi da si', ru: 'следовало бы' },
            { sr: 'bih li mogao', ru: 'мог бы я' },
            { sr: 'mora da je', ru: 'должно быть' },
          ] },
          { type: 'build', ru: 'Знай я — давно бы ушёл.', sr: 'Da sam znao, davno bih otišao.', extra: ['idem', 'ću otići'] },
        ],
      },
      {
        id: 's7u4l51',
        titleRu: 'Гипотетика в письме',
        titleSr: 'Hipotetika u pismu',
        insight:
          'В эссе и письме гипотетика строит абзац целиком: предположение (pretpostavimo da...) → развитие (u tom slučaju...) → вывод (prema tome...). «Pretpostavimo» — «допустим» — академическое «zamisli».',
        exercises: [
          { type: 'choice', prompt: 'Допустим, что это правда.', promptLang: 'ru', options: ['Pretpostavimo da je to tačno.', 'Zamislim da je to tačno.', 'Mislim da je tačno.', 'Znam da je to tačno.'], answer: 0 },
          { type: 'choice', prompt: 'Pretpostavimo da je cena niska.', promptLang: 'sr', options: ['Допустим, цена низкая.', 'Цена точно низкая.', 'Я думаю, цена низкая.', 'Представь низкую цену.'], answer: 0 },
          { type: 'match', pairs: [
            { sr: 'pretpostavimo da', ru: 'допустим, что' },
            { sr: 'u tom slučaju', ru: 'в том случае' },
            { sr: 'prema tome', ru: 'следовательно' },
            { sr: 'alternativno', ru: 'альтернативно' },
            { sr: 'najzad', ru: 'наконец' },
          ] },
          { type: 'blank', ru: 'В том случае план не сработает.', before: '', after: ' plan neće uspeti.', answer: 'U tom slučaju', options: ['U tom slučaju', 'Prema tome', 'Pretpostavimo', 'Najzad'] },
          { type: 'build', ru: 'Допустим, что он прав.', sr: 'Pretpostavimo da je u pravu.', extra: ['znamo', 'mislimo'] },
          { type: 'transform', sr: 'Cena je niska. Kupujemo.', ru: 'Цена низкая. Покупаем.', instruction: 'Сделайте гипотезой: «Допустим, что…»', options: ['Pretpostavimo da je cena niska — kupujemo.', 'Cena je niska; jer kupujemo.', 'Kad bi cena bila niska, kupili bismo.', 'Cena niska kupuje.'], answer: 0 },
        ],
      },
      {
        id: 's7u4l52',
        titleRu: 'Обзор: гипотетика',
        titleSr: 'Pregled: hipotetika',
        insight:
          'Итог темы: кондиционал II (bih + perfekt) — мотор ирреальности; da + perfekt — сожаление; kad bi samo — желание; mora da je — предположение. Сербская гипотетика — точная копия славянской логики, которую вы уже знаете по русскому.',
        exercises: [
          { type: 'match', pairs: [
            { sr: 'bih', ru: 'я бы' },
            { sr: 'da sam znao', ru: 'знал бы я' },
            { sr: 'kad bi samo', ru: 'если бы только' },
            { sr: 'trebalo bi da si', ru: 'следовало бы' },
            { sr: 'ako bude', ru: 'если будет' },
            { sr: 'mora da je', ru: 'должно быть' },
            { sr: 'pretpostavimo da', ru: 'допустим, что' },
          ] },
          { type: 'choice', prompt: 'Какая форма выражает сожаление?', promptLang: 'ru', options: ['Da sam znao!', 'Znam!', 'Bi znao!', 'Znao sam!'], answer: 0 },
          { type: 'choice', prompt: 'Izaberi tačno: «___ bio došao, kad bih imao vremena.»', promptLang: 'sr', options: ['Bio bih', 'Bio sam', 'Bio', 'Biću'], answer: 0 },
          { type: 'blank', ru: 'Если бы только он позвонил!', before: '', after: ' barem pozvao!', answer: 'Da', options: ['Da', 'Ako', 'Mora', 'Znao'] },
          { type: 'build', ru: 'Если будет хорошо, пойдём гулять.', sr: 'Ako bude lepo, ići ćemo u šetnju.', extra: ['bilo', 'bi'] },
          { type: 'transform', sr: 'Zaboravio je ključ.', ru: 'Он забыл ключ.', instruction: 'Предположение: «Должно быть, забыл»', options: ['Mora da je zaboravio ključ.', 'Zaboraviće ključ.', 'Zaboravio je mora ključ.', 'Verovatno zaboravlja ključ.'], answer: 0 },
        ],
      },
    ],
  },
];
