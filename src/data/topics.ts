// Ситуативные темы: мини-курсы «слова → фразы → грамматика → практика».
// Пакет не дублирует контент: слова берутся из тем словаря (vocab.ts),
// грамматика — из тем тренажёра (Grammar Trainer/json/topics), а здесь
// хранятся связки, собственные фразы темы, дополнительные слова
// (например, праздничная лексика) и заметки культуролога.

export type TopicIconName =
  | 'coffee'
  | 'shopping'
  | 'city'
  | 'travel'
  | 'doctor'
  | 'home'
  | 'family'
  | 'work'
  | 'weather'
  | 'sport'
  | 'tech'
  | 'culture'
  | 'slava'
  | 'christmas'
  | 'easter'
  | 'holidays'
  | 'gifts'
  | 'epiphany'
  | 'spring'
  | 'summer'
  | 'wedding';

export interface TopicPhrase {
  sr: string;
  ru: string;
}

/** Дополнительное слово темы, которого нет в общих словарных темах. */
export interface TopicCustomWord {
  sr: string;
  ru: string;
  example?: string;
}

/** Заметка культуролога: сербский текст и русский перевод. */
export interface TopicCultureNote {
  sr: string;
  ru: string;
}

export interface TopicGrammarLink {
  /** id темы из src/data/Grammar Trainer/json/topics/<id>.json */
  id: string;
  titleRu: string;
}

export interface TopicPack {
  id: string;
  titleRu: string;
  titleSr: string;
  icon: TopicIconName;
  /** CEFR-диапазон темы: по нему подбираются слова не выше уровня. */
  cefr: string;
  descriptionRu: string;
  /** id словарных тем из vocabThemes (core-N-... / extra-N-...). */
  vocabThemeIds: string[];
  /** Сколько слов темы показывать в одном заходе. */
  wordLimit?: number;
  /** Собственные слова темы: входят в каждый заход и в пул дистракторов. */
  extraWords?: TopicCustomWord[];
  phrases: TopicPhrase[];
  /** Заметки культуролога о традициях темы (сербский + русский). */
  cultureNotes?: TopicCultureNote[];
  trainerTopics: TopicGrammarLink[];
  /** Сколько заданий в итоговой практике. */
  practiceSize?: number;
}

export const topicPacks: TopicPack[] = [
  {
    id: 'cafe',
    titleRu: 'В кафе и ресторане',
    titleSr: 'U kafiću i restoranu',
    icon: 'coffee',
    cefr: 'A1',
    descriptionRu: 'Заказать еду и напитки, спросить меню и счёт, поблагодарить.',
    vocabThemeIds: [
      'core-1-еда-и-кухня',
      'core-15-числа-время-и-меры',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Dobar dan! Imate li slobodan sto?', ru: 'Добрый день! Есть свободный столик?' },
      { sr: 'Mogu li da vidim meni, molim vas?', ru: 'Можно посмотреть меню, пожалуйста?' },
      { sr: 'Šta preporučujete?', ru: 'Что вы посоветуете?' },
      { sr: 'Ja bih jednu kafu i čašu vode, molim vas.', ru: 'Я бы взял одну кофе и стакан воды, пожалуйста.' },
      { sr: 'Da li je ovo bez mesa?', ru: 'Это без мяса?' },
      { sr: 'Račun, molim vas.', ru: 'Счёт, пожалуйста.' },
      { sr: 'Bilo je ukusno, hvala!', ru: 'Было очень вкусно, спасибо!' },
      { sr: 'Mogu li da platim karticom?', ru: 'Могу я заплатить картой?' },
    ],
    trainerTopics: [
      { id: 'beginner-11', titleRu: 'Глагол imati (иметь)' },
      { id: 'elementary-06', titleRu: 'Винительный падеж (аккузатив)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'shopping',
    titleRu: 'В магазине и на рынке',
    titleSr: 'U prodavnici i na pijaci',
    icon: 'shopping',
    cefr: 'A1',
    descriptionRu: 'Попросить нужный товар, узнать цену и вес, оплатить покупку.',
    vocabThemeIds: [
      'core-12-магазины-и-деньги',
      'core-1-еда-и-кухня',
      'core-5-одежда-и-обувь',
      'core-15-числа-время-и-меры',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Koliko košta ovo?', ru: 'Сколько это стоит?' },
      { sr: 'Imate li ovo u drugoj veličini?', ru: 'У вас есть это другого размера?' },
      { sr: 'Mogu li da probam?', ru: 'Можно примерить?' },
      { sr: 'Koliko košta pola kilograma jabuka?', ru: 'Сколько стоят полкило яблок?' },
      { sr: 'Molim vas, dajte mi sto grama sira.', ru: 'Дайте мне, пожалуйста, сто граммов сыра.' },
      { sr: 'Da li primate kartice?', ru: 'Вы принимаете карты?' },
      { sr: 'Previše je skupo. Ima li nešto jeftinije?', ru: 'Слишком дорого. Есть что-нибудь подешевле?' },
      { sr: 'Uzeću ovo, hvala.', ru: 'Я возьму это, спасибо.' },
    ],
    trainerTopics: [
      { id: 'elementary-06', titleRu: 'Винительный падеж (аккузатив)' },
      { id: 'elementary-24', titleRu: 'Числительные и существительные' },
    ],
    practiceSize: 12,
  },
  {
    id: 'city',
    titleRu: 'Город и транспорт',
    titleSr: 'Grad i prevoz',
    icon: 'city',
    cefr: 'A1→A2',
    descriptionRu: 'Спросить дорогу, купить билет и разобраться в остановках.',
    vocabThemeIds: [
      'core-3-улица-и-город',
      'core-14-путешествия-и-отдых',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Izvinite, gde je autobuska stanica?', ru: 'Извините, где автобусная остановка?' },
      { sr: 'Kako da dođem do centra?', ru: 'Как добраться до центра?' },
      { sr: 'Da li ide ovaj autobus do aerodroma?', ru: 'Этот автобус идёт до аэропорта?' },
      { sr: 'Koliko košta karta?', ru: 'Сколько стоит билет?' },
      { sr: 'Gde mogu da kupim kartu?', ru: 'Где я могу купить билет?' },
      { sr: 'Na kojoj stanici da siđem?', ru: 'На какой остановке мне выйти?' },
      { sr: 'Koliko traje vožnja?', ru: 'Сколько длится поездка?' },
      { sr: 'Je li ovo mesto slobodno?', ru: 'Это место свободно?' },
    ],
    trainerTopics: [
      { id: 'elementary-20', titleRu: 'Глаголы движения (ići, doći)' },
      { id: 'elementary-23', titleRu: 'Предлоги с винительным/предложным падежом' },
    ],
    practiceSize: 12,
  },
  {
    id: 'travel',
    titleRu: 'В путешествии и отеле',
    titleSr: 'Na putovanju i u hotelu',
    icon: 'travel',
    cefr: 'A2',
    descriptionRu: 'Аэропорт, паспортный контроль, заселение и вопросы на ресепшене.',
    vocabThemeIds: [
      'core-14-путешествия-и-отдых',
      'core-4-дом-и-квартира',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Imam rezervaciju na ime Petrov.', ru: 'У меня бронь на фамилию Петров.' },
      { sr: 'Da li je doručak uključen u cenu?', ru: 'Завтрак включён в цену?' },
      { sr: 'Kada je prijava, a kada odjava?', ru: 'Когда заезд, а когда выезд?' },
      { sr: 'Mogu li da ostavim prtljag u hotelu?', ru: 'Можно оставить багаж в отеле?' },
      { sr: 'Gde je kapija za ukrcavanje?', ru: 'Где выход на посадку?' },
      { sr: 'Let kasni jedan sat.', ru: 'Рейс задерживается на час.' },
      { sr: 'Izgubio sam pasoš.', ru: 'Я потерял паспорт.' },
      { sr: 'Možete li da mi pozovete taksi?', ru: 'Можете вызвать мне такси?' },
    ],
    trainerTopics: [
      { id: 'elementary-02', titleRu: 'Футур I: отрицание и вопросы' },
      { id: 'elementary-03', titleRu: 'Императив' },
    ],
    practiceSize: 12,
  },
  {
    id: 'doctor',
    titleRu: 'У врача',
    titleSr: 'Kod lekara',
    icon: 'doctor',
    cefr: 'A2',
    descriptionRu: 'Объяснить, что болит, записаться на приём и купить лекарство.',
    vocabThemeIds: ['core-7-тело-и-здоровье', 'core-23-разговорные-фразы'],
    wordLimit: 20,
    phrases: [
      { sr: 'Dobar dan, imam zakazano za deset sati.', ru: 'Добрый день, я записан на десять часов.' },
      { sr: 'Loše mi je već dva dana.', ru: 'Мне плохо уже два дня.' },
      { sr: 'Boli me glava i grlo.', ru: 'У меня болит голова и горло.' },
      { sr: 'Imam temperaturu i kašalj.', ru: 'У меня температура и кашель.' },
      { sr: 'Da li je ovo zarazno?', ru: 'Это заразно?' },
      { sr: 'Treba mi lek protiv bolova.', ru: 'Мне нужно обезболивающее.' },
      { sr: 'Kako da uzimam ove tablete?', ru: 'Как принимать эти таблетки?' },
      { sr: 'Kada treba da dođem na kontrolu?', ru: 'Когда прийти на проверку?' },
    ],
    trainerTopics: [
      { id: 'elementary-01', titleRu: 'Перфекат: отрицание и вопросы' },
      { id: 'elementary-21', titleRu: 'Morati / trebati (должен / нужно)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'home',
    titleRu: 'Дом и квартира',
    titleSr: 'Dom i stan',
    icon: 'home',
    cefr: 'A1',
    descriptionRu: 'Комнаты, мебель, аренда квартиры и бытовые просьбы.',
    vocabThemeIds: ['core-4-дом-и-квартира', 'core-23-разговорные-фразы'],
    wordLimit: 20,
    phrases: [
      { sr: 'Tražim stan na mesec dana.', ru: 'Ищу квартиру на месяц.' },
      { sr: 'Koliko je kirija?', ru: 'Сколько стоит аренда?' },
      { sr: 'Da li je uključena struja?', ru: 'Электричество включено в стоимость?' },
      { sr: 'Stan je svetao i blizu centra.', ru: 'Квартира светлая и близко к центру.' },
      { sr: 'Gde je prekidač za svetlo?', ru: 'Где выключатель света?' },
      { sr: 'Kako se uključuje bojler?', ru: 'Как включается бойлер?' },
      { sr: 'Mogu li da ostavim ključ kod komšije?', ru: 'Можно оставить ключ у соседа?' },
      { sr: 'Koja je šifra za Wi-Fi?', ru: 'Какой пароль от Wi-Fi?' },
    ],
    trainerTopics: [
      { id: 'beginner-10', titleRu: 'Конструкция ima / nema (есть / нет)' },
      { id: 'elementary-09', titleRu: 'Предложный падеж (локатив)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'family',
    titleRu: 'Семья и знакомство',
    titleSr: 'Porodica i upoznavanje',
    icon: 'family',
    cefr: 'A1',
    descriptionRu: 'Рассказать о себе и семье, познакомиться и поддержать беседу.',
    vocabThemeIds: [
      'core-6-семья-и-люди',
      'core-16-чувства-характер-и-общение',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Kako se zoveš?', ru: 'Как тебя зовут?' },
      { sr: 'Drago mi je, ja sam Ana.', ru: 'Приятно познакомиться, я Ана.' },
      { sr: 'Odakle si?', ru: 'Откуда ты?' },
      { sr: 'Živim u Beogradu sa porodicom.', ru: 'Я живу в Белграде с семьёй.' },
      { sr: 'Imam brata i mlađu sestru.', ru: 'У меня есть брат и младшая сестра.' },
      { sr: 'Čime se baviš?', ru: 'Чем ты занимаешься?' },
      { sr: 'Koliko imaš godina?', ru: 'Сколько тебе лет?' },
      { sr: 'Kako se to kaže na srpskom?', ru: 'Как это сказать по-сербски?' },
    ],
    trainerTopics: [
      { id: 'beginner-07', titleRu: 'Личные местоимения' },
      { id: 'beginner-08', titleRu: 'Притяжательные местоимения' },
    ],
    practiceSize: 12,
  },
  {
    id: 'work',
    titleRu: 'Работа и офис',
    titleSr: 'Posao i kancelarija',
    icon: 'work',
    cefr: 'A2→B1',
    descriptionRu: 'Собеседование, рабочее расписание, письма и звонки.',
    vocabThemeIds: [
      'core-10-работа-и-профессии',
      'core-13-техника-и-связь',
      'core-11-школа-и-образование',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Tražim posao u struci.', ru: 'Ищу работу по специальности.' },
      { sr: 'Imam sastanak u deset sati.', ru: 'У меня встреча в десять часов.' },
      { sr: 'Možete li da mi pošaljete ugovor na mejl?', ru: 'Можете отправить мне договор на почту?' },
      { sr: 'Radim od devet do pet.', ru: 'Я работаю с девяти до пяти.' },
      { sr: 'Da li sutra radite?', ru: 'Вы завтра работаете?' },
      { sr: 'Imam slobodan dan.', ru: 'У меня выходной.' },
      { sr: 'Kada je pauza za ručak?', ru: 'Когда перерыв на обед?' },
      { sr: 'Hvala na brzom odgovoru.', ru: 'Спасибо за быстрый ответ.' },
    ],
    trainerTopics: [
      { id: 'elementary-21', titleRu: 'Morati / trebati (должен / нужно)' },
      { id: 'pre-intermediate-12', titleRu: 'Придаточные причины и цели' },
    ],
    practiceSize: 12,
  },
  {
    id: 'weather',
    titleRu: 'Погода и времена года',
    titleSr: 'Vreme i godišnja doba',
    icon: 'weather',
    cefr: 'A1→A2',
    descriptionRu: 'Поговорить о погоде, планах на выходные и времени.',
    vocabThemeIds: [
      'core-8-природа-и-погода',
      'core-15-числа-время-и-меры',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Kakvo je vreme danas?', ru: 'Какая сегодня погода?' },
      { sr: 'Napolju pada kiša.', ru: 'На улице идёт дождь.' },
      { sr: 'Danas je veoma toplo.', ru: 'Сегодня очень тепло.' },
      { sr: 'Zimi ovde ima mnogo snega.', ru: 'Зимой здесь много снега.' },
      { sr: 'U proleće volim da šetam po parku.', ru: 'Весной я люблю гулять по парку.' },
      { sr: 'Leti idemo na more.', ru: 'Летом мы едем на море.' },
      { sr: 'U jesen često pada kiša.', ru: 'Осенью часто идёт дождь.' },
      { sr: 'Kažu da će sutra biti sunčano.', ru: 'Говорят, завтра будет солнечно.' },
    ],
    trainerTopics: [
      { id: 'beginner-03', titleRu: 'Прошедшее время (перфекат)' },
      { id: 'beginner-04', titleRu: 'Будущее время (футур I)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'sport',
    titleRu: 'Спорт и активный отдых',
    titleSr: 'Sport i slobodno vreme',
    icon: 'sport',
    cefr: 'A2',
    descriptionRu: 'Обсудить спорт, договориться о встрече и планах на вечер.',
    vocabThemeIds: [
      'core-2-спорт',
      'core-14-путешествия-и-отдых',
      'core-16-чувства-характер-и-общение',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Igrate li fudbal ove nedelje?', ru: 'Вы играете в футбол на этой неделе?' },
      { sr: 'Hoćeš li da idemo na bazen?', ru: 'Хочешь пойти в бассейн?' },
      { sr: 'Treniram tri puta nedeljno.', ru: 'Я тренируюсь три раза в неделю.' },
      { sr: 'Ko je pobedio na utakmici?', ru: 'Кто победил в матче?' },
      { sr: 'Rezultat je bio dva prema jedan.', ru: 'Счёт был два один.' },
      { sr: 'Bavim se košarkom od detinjstva.', ru: 'Я занимаюсь баскетболом с детства.' },
      { sr: 'Hajde da trčimo ujutru.', ru: 'Давай побежим утром.' },
      { sr: 'Umoran sam, treba mi odmor.', ru: 'Я устал, мне нужен отдых.' },
    ],
    trainerTopics: [
      { id: 'elementary-20', titleRu: 'Глаголы движения (ići, doći)' },
      { id: 'beginner-04', titleRu: 'Будущее время (футур I)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'tech',
    titleRu: 'Телефон и интернет',
    titleSr: 'Telefon i internet',
    icon: 'tech',
    cefr: 'A2',
    descriptionRu: 'Связь, интернет, приложения и просьбы о помощи с техникой.',
    vocabThemeIds: ['core-13-техника-и-связь', 'core-23-разговорные-фразы'],
    wordLimit: 20,
    phrases: [
      { sr: 'Znaš li šifru za Wi-Fi?', ru: 'Ты знаешь пароль от Wi-Fi?' },
      { sr: 'Internet ne radi.', ru: 'Интернет не работает.' },
      { sr: 'Nema signala u podrumu.', ru: 'В подвале нет связи.' },
      { sr: 'Možeš li da mi pošalješ poruku?', ru: 'Можешь отправить мне сообщение?' },
      { sr: 'Pozovi me kad stigneš.', ru: 'Позвони мне, когда приедешь.' },
      { sr: 'Kako da instaliram ovu aplikaciju?', ru: 'Как установить это приложение?' },
      { sr: 'Ne mogu da se setim lozinke.', ru: 'Не могу вспомнить пароль.' },
      { sr: 'Punjač mi se pokvario.', ru: 'У меня сломалось зарядное устройство.' },
    ],
    trainerTopics: [
      { id: 'beginner-13', titleRu: 'Moći / ne moći (мочь / не мочь)' },
      { id: 'pre-intermediate-17', titleRu: 'Безличные предложения' },
    ],
    practiceSize: 12,
  },
  {
    id: 'culture',
    titleRu: 'Культура и общество',
    titleSr: 'Kultura i društvo',
    icon: 'culture',
    cefr: 'B1',
    descriptionRu: 'Кафана, гостеприимство, традиции и разговор о сербской культуре и обществе.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-25-общество-и-право',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    phrases: [
      { sr: 'Srećna slava!', ru: 'С праздником славы!' },
      { sr: 'Hvala što ste nas pozvali.', ru: 'Спасибо, что пригласили.' },
      { sr: 'Čestitam ti rođendan!', ru: 'Поздравляю тебя с днём рождения!' },
      { sr: 'Srećna Nova godina i Božić!', ru: 'С Новым годом и Рождеством!' },
      { sr: 'Idemo na slavu kod prijatelja.', ru: 'Мы идём на славу к друзьям.' },
      { sr: 'Za Božić domaćini prave česnicu.', ru: 'На Рождество хозяева готовят чесницу.' },
      { sr: 'Na Vaskrs se farbaju jaja.', ru: 'На Пасху красят яйца.' },
      { sr: 'Kafana je deo naše kulture.', ru: 'Кафана — часть нашей культуры.' },
      { sr: 'Gostoprimstvo je važna osobina srpskog naroda.', ru: 'Гостеприимство — важная черта сербского народа.' },
    ],
    trainerTopics: [
      { id: 'beginner-05', titleRu: 'Прилагательные: род и число' },
      { id: 'elementary-03', titleRu: 'Императив' },
    ],
    practiceSize: 12,
  },
  {
    id: 'slava',
    titleRu: 'Слава — семейный праздник',
    titleSr: 'Krsna slava',
    icon: 'slava',
    cefr: 'A2→B1',
    descriptionRu: 'Что такое крсна слава, как её наследуют, что стоит на столе и что говорят гостям.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-6-семья-и-люди',
      'core-1-еда-и-кухня',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    extraWords: [
      {
        sr: 'krsna slava',
        ru: 'крсна слава (семейный праздник в честь святого покровителя)',
        example: 'Krsna slava se nasleđuje s oca na sina. — Крсна слава передаётся от отца к сыну.',
      },
      {
        sr: 'slavski kolač',
        ru: 'славский колач (обрядовый хлеб)',
        example: 'Domaćica mesi slavski kolač. — Хозяйка замешивает славский колач.',
      },
      {
        sr: 'žito (koljivo)',
        ru: 'жито, кольиво (варёная пшеница с орехами и мёдом)',
        example: 'Žito se služi na početku slave. — Жито подают в начале славы.',
      },
      {
        sr: 'slavska sveća',
        ru: 'славская свеча',
        example: 'Domaćin pali slavsku sveću. — Хозяин зажигает славскую свечу.',
      },
      {
        sr: 'domaćin',
        ru: 'хозяин (принимающий гостей)',
        example: 'Domaćin je pozvao rodbinu i komšije. — Хозяин позвал родню и соседей.',
      },
      {
        sr: 'domaćica',
        ru: 'хозяйка',
        example: 'Domaćica priprema slavsku trpezu. — Хозяйка готовит славский стол.',
      },
      {
        sr: 'gost',
        ru: 'гость',
        example: 'Gost ulazi i čestita domaćinu slavu. — Гость входит и поздравляет хозяина со славой.',
      },
      {
        sr: 'svetac',
        ru: 'святой (небесный покровитель)',
        example: 'Svaka porodica ima svog sveca zaštitnika. — У каждой семьи есть свой святой покровитель.',
      },
      {
        sr: 'Nikoljdan',
        ru: 'Никольдан (день Святого Николая, 19 декабря)',
        example: 'Nikoljdan je najčešća slava u Srbiji. — Никольдан — самая частая слава в Сербии.',
      },
      {
        sr: 'Aranđelovdan',
        ru: 'Аранджеловдан (день Архангела Михаила, 21 ноября)',
        example: 'Aranđelovdan se slavi 21. novembra. — Аранджеловдан отмечают 21 ноября.',
      },
      {
        sr: 'Đurđevdan',
        ru: 'Джурджевдан (день Святого Георгия, 6 мая)',
        example: 'Đurđevdan se slavi 6. maja. — Джурджевдан отмечают 6 мая.',
      },
      {
        sr: 'naslediti',
        ru: 'унаследовать',
        example: 'Sin nasleđuje slavu od oca. — Сын наследует славу от отца.',
      },
      {
        sr: 'rodbina',
        ru: 'родня',
        example: 'Na slavu dolazi celokupna rodbina. — На славу приходит вся родня.',
      },
      {
        sr: 'kum',
        ru: 'крёстный (свидетель на свадьбе)',
        example: 'Kum je uvek dobrodošao gost. — Кум всегда желанный гость.',
      },
      {
        sr: 'običaj',
        ru: 'обычай',
        example: 'Slava je jedinstven srpski običaj. — Слава — уникальный сербский обычай.',
      },
      {
        sr: 'čestitati',
        ru: 'поздравлять',
        example: 'Svi gosti čestitaju domaćinu slavu. — Все гости поздравляют хозяина со славой.',
      },
      {
        sr: 'trpeza',
        ru: 'накрытый стол, трапеза',
        example: 'Na slavskoj trpezi ima mnogo jela. — На славском столе много блюд.',
      },
    ],
    phrases: [
      { sr: 'Srećna slava!', ru: 'С праздником славы!' },
      { sr: 'Čestitam vam slavu!', ru: 'Поздравляю вас со славой!' },
      { sr: 'Neka je srećna i vesela slava!', ru: 'Пусть слава будет счастливой и весёлой!' },
      { sr: 'Hvala što ste došli. Izvolite, sedite!', ru: 'Спасибо, что пришли. Проходите, садитесь!' },
      { sr: 'Koji ti je svetac?', ru: 'Кто твой святой покровитель?' },
      { sr: 'Sveti Nikola je naša slava.', ru: 'Святой Николай — наша слава.' },
      { sr: 'Slava se nasleđuje s oca na sina.', ru: 'Слава передаётся от отца к сыну.' },
      { sr: 'Na slavi se lomi slavski kolač i služi žito.', ru: 'На славе разламывают славский колач и подают жито.' },
      { sr: 'Gost donese vino, kolač ili slatkiše.', ru: 'Гость приносит вино, пирог или сладости.' },
      { sr: 'Hvala na gostoprimstvu! Doviđenja!', ru: 'Спасибо за гостеприимство! До свидания!' },
    ],
    cultureNotes: [
      {
        sr: 'Krsna slava je porodični praznik u čast sveca zaštitnika kuće. Nasleđuje se najčešće s oca na sina, a udate žene obično slave slavu svog muža.',
        ru: 'Крсна слава — семейный праздник в честь святого покровителя дома. Чаще всего она наследуется от отца к сыну, а замужние женщины обычно празднуют славу мужа.',
      },
      {
        sr: 'Najčešće slave su Sveti Nikola (Nikoljdan), Sveti Arhanđel Mihailo (Aranđelovdan), Sveti Đorđe (Đurđevdan), Sveti Jovan (Jovanjdan), Sveti Dimitrije (Mitrovdan) i Sveti Sava (Savindan).',
        ru: 'Самые частые славы — Святой Николай (Никольдан), Святой Архангел Михаил (Аранджеловдан), Святой Георгий (Джурджевдан), Святой Иоанн (Йованьдан), Святой Димитрий (Митровдан) и Святой Савва (Савиндан).',
      },
      {
        sr: 'Na slavskoj trpezi su slavski kolač, žito (koljivo), crno vino i slavska sveća. Sveštenik osveštava kolač, žito i vino, a onda se kolač lomi i deli.',
        ru: 'На славском столе — славский колач, жито (кольиво), красное вино и славская свеча. Священник освящает колач, жито и вино, а затем колач разламывают и делят.',
      },
      {
        sr: 'Slava je 2014. godine upisana na Uneskovu listu nematerijalnog kulturnog nasleđa čovečanstva.',
        ru: 'В 2014 году слава была включена в список нематериального культурного наследия человечества ЮНЕСКО.',
      },
      {
        sr: 'Gost na slavu ne dolazi praznih ruku: donosi vino, kolač ili slatkiše, a za decu ponekad i poklon. Domaćin ga prima uz kafu i mesto za stolom.',
        ru: 'Гость на славу не приходит с пустыми руками: приносит вино, пирог или сладости, а детям иногда и подарок. Хозяин встречает его кофе и местом за столом.',
      },
      {
        sr: 'Na slavu se pozivaju rodbina, kumovi, prijatelji i komšije. Ko dođe u posetu, dobije kafu, slatko i mesto za stolom, a slavlje često traje do kasno u noć.',
        ru: 'На славу приглашают родню, крёстных, друзей и соседей. Кто приходит в гости, получает кофе, сладости и место за столом, а торжество часто длится до поздней ночи.',
      },
    ],
    trainerTopics: [
      { id: 'beginner-12', titleRu: 'Возвратные глаголы (se)' },
      { id: 'elementary-08', titleRu: 'Дательный падеж (датив)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'bozic',
    titleRu: 'Рождество и Новый год',
    titleSr: 'Božić i Nova godina',
    icon: 'christmas',
    cefr: 'A1→A2',
    descriptionRu: 'Православное Рождество 7 января, Бадњи дан, бадняк, чесница, полазник, колядки и встреча Нового года.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-6-семья-и-люди',
      'core-1-еда-и-кухня',
      'core-15-числа-время-и-меры',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    extraWords: [
      {
        sr: 'Božić',
        ru: 'Рождество (7 января)',
        example: 'U Srbiji se Božić slavi 7. januara. — В Сербии Рождество отмечают 7 января.',
      },
      {
        sr: 'Badnji dan',
        ru: 'Бадњи дан (сочельник, 6 января)',
        example: 'Badnji dan je dan pre Božića. — Бадњи дан — день перед Рождеством.',
      },
      {
        sr: 'badnjak',
        ru: 'бадняк (дубовая ветка, которую вносят в дом)',
        example: 'Badnjak se unosi u kuću na Badnji dan. — Бадняк вносят в дом в Бадњи дан.',
      },
      {
        sr: 'Badnje veče',
        ru: 'рождественский вечер',
        example: 'Na Badnje veče porodica je okupljena za stolom. — В рождественский вечер семья собирается за столом.',
      },
      {
        sr: 'Tucindan',
        ru: 'Туциндан (день перед сочельником, когда готовят печеницу)',
        example: 'Tucindan je dva dana pre Božića. — Туциндан — за два дня до Рождества.',
      },
      {
        sr: 'česnica',
        ru: 'чесница (обрядовый рождественский хлеб)',
        example: 'Česnica se lomi na delove za svakog ukućana. — Чесницу разламывают на части для каждого домашнего.',
      },
      {
        sr: 'pečenica',
        ru: 'печеница (рождественский жареный поросёнок)',
        example: 'Za Božić se peče pečenica. — На Рождество жарят печеницу.',
      },
      {
        sr: 'polaznik',
        ru: 'полазник (первый гость на Рождество)',
        example: 'Polaznik je prvi gost na Božić. — Полазник — первый гость на Рождество.',
      },
      {
        sr: 'korinđanje',
        ru: 'колядование (рождественский обход с песнями)',
        example: 'Deca idu u korinđanje i pevaju božićne pesme. — Дети ходят колядовать и поют рождественские песни.',
      },
      {
        sr: 'božićna čestitka',
        ru: 'рождественская открытка',
        example: 'Poslali smo božićne čestitke rodbini. — Мы отправили рождественские открытки родне.',
      },
      {
        sr: 'Deda Mraz',
        ru: 'Дед Мороз',
        example: 'Deda Mraz donosi poklone deci za Novu godinu. — Дед Мороз приносит детям подарки на Новый год.',
      },
      {
        sr: 'Nova godina',
        ru: 'Новый год',
        example: 'Nova godina se dočekuje 1. januara. — Новый год встречают 1 января.',
      },
      {
        sr: 'doček Nove godine',
        ru: 'встреча Нового года',
        example: 'Doček Nove godine je na gradskom trgu. — Встреча Нового года — на городской площади.',
      },
      {
        sr: 'Srpska nova godina',
        ru: 'Сербский Новый год (14 января)',
        example: 'Srpska nova godina se slavi 14. januara. — Сербский Новый год отмечают 14 января.',
      },
      {
        sr: 'vatromet',
        ru: 'фейерверк',
        example: 'U ponoć se pali vatromet. — В полночь запускают фейерверк.',
      },
      {
        sr: 'nazdraviti',
        ru: 'поднять тост, провозгласить здравицу',
        example: 'Uz čašu se nazdravlja za srećnu godinu. — С бокалом поднимают тост за счастливый год.',
      },
      {
        sr: 'želja',
        ru: 'желание',
        example: 'Za Novu godinu svako ima jednu želju. — На Новый год у каждого есть одно желание.',
      },
    ],
    phrases: [
      { sr: 'Hristos se rodi!', ru: 'Христос родился!' },
      { sr: 'Vaistinu se rodi!', ru: 'Воистину родился!' },
      { sr: 'Srećan Božić!', ru: 'Счастливого Рождества!' },
      { sr: 'Srećna Nova godina!', ru: 'С Новым годом!' },
      { sr: 'Badnji dan je uoči Božića.', ru: 'Бадњи дан — канун Рождества.' },
      { sr: 'Na Badnji dan se u kuću unosi badnjak.', ru: 'В Бадњи дан в дом вносят бадняк.' },
      { sr: 'Na Badnji dan se posti, a za Božić se postavlja bogata trpeza.', ru: 'В Бадњи дан постятся, а на Рождество накрывают богатый стол.' },
      { sr: 'Za Božić domaćini prave česnicu i peku pečenicu.', ru: 'На Рождество хозяева готовят чесницу и жарят печеницу.' },
      { sr: 'Ko nađe novčić u česnici, biće srećan cele godine.', ru: 'Кто найдёт монетку в чеснице, будет счастлив весь год.' },
      { sr: 'Prvi gost na Božić zove se polaznik i donosi sreću u kuću.', ru: 'Первый гость на Рождество называется полазником и приносит в дом удачу.' },
      { sr: 'Deca dobijaju poklone ispod jelke.', ru: 'Дети получают подарки под ёлкой.' },
      { sr: 'U ponoć svi nazdravljaju uz vatromet i čestitaju Novu godinu.', ru: 'В полночь все поднимают тосты под фейерверк и поздравляют с Новым годом.' },
      { sr: 'Kod nas se srpska Nova godina slavi i 14. januara.', ru: 'У нас Сербский Новый год отмечают ещё и 14 января.' },
    ],
    cultureNotes: [
      {
        sr: 'Srpska pravoslavna crkva računa vreme po julijanskom kalendaru, pa se Božić u Srbiji slavi 7. januara.',
        ru: 'Сербская православная церковь считает время по юлианскому календарю, поэтому Рождество в Сербии отмечают 7 января.',
      },
      {
        sr: 'Tri dana božićnih praznika su Tucindan, Badnji dan i Božić. Na Badnji dan se posti, u dom se unose badnjak i slama, a deca pevaju božićne pesme.',
        ru: 'Три дня рождественских праздников — Туциндан, Бадњи дан и Рождество. В Бадњи дан постятся, в дом вносят бадняк и солому, а дети поют рождественские песни.',
      },
      {
        sr: 'Česnica se mesi od belog brašna i lomi rukama na onoliko delova koliko je ukućana. U nekim krajevima se u nju stavlja novčić, a onaj ko ga nađe smatra se srećnim u godini koja dolazi.',
        ru: 'Чесница замешивается из белой муки и разламывается руками на столько частей, сколько членов семьи. В некоторых краях в неё кладут монетку, и тот, кто её найдёт, считается счастливым в наступающем году.',
      },
      {
        sr: 'Prvi gost koji uđe u kuću na Božić zove se polaznik. Veruje se da kući donosi sreću i zdravlje, pa domaćini žele da to bude dete ili mlad, zdrav čovek.',
        ru: 'Первый гость, входящий в дом на Рождество, называется полазником. Считается, что он приносит в дом счастье и здоровье, поэтому хозяева надеются, что им станет ребёнок или молодой, здоровый человек.',
      },
      {
        sr: 'Nova godina se dočekuje na trgovima, uz muziku, vatromet i čestitke. Deci poklone donosi Deda Mraz, a u nekim krajevima i Božić Bata.',
        ru: 'Новый год встречают на площадях под музыку, с фейерверком и поздравлениями. Детям подарки приносит Дед Мороз, а в некоторых краях — Божич-Бата.',
      },
      {
        sr: 'Pravoslavna ili srpska Nova godina slavi se 14. januara, na Vasiljevdan. Tada se ponovo čestita Nova godina i nastavlja praznično veselje.',
        ru: 'Православный, или Сербский, Новый год отмечают 14 января, на Васильевдан. В этот день снова поздравляют с Новым годом и продолжают праздничное веселье.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-06', titleRu: 'Винительный падеж (аккузатив)' },
      { id: 'beginner-04', titleRu: 'Будущее время (футур I)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'vaskrs',
    titleRu: 'Пасха — Васкрс',
    titleSr: 'Vaskrs',
    icon: 'easter',
    cefr: 'A2→B1',
    descriptionRu: 'Главный праздник, крашение яиц, «чуваркуча», троекратное приветствие, битьё яйцами и пасхальный стол.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-1-еда-и-кухня',
      'core-6-семья-и-люди',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    extraWords: [
      {
        sr: 'Vaskrs',
        ru: 'Пасха',
        example: 'Vaskrs je najveći hrišćanski praznik. — Пасха — самый большой христианский праздник.',
      },
      {
        sr: 'Veliki petak',
        ru: 'Страстная пятница',
        example: 'Na Veliki petak se farbaju jaja. — На Страстную пятницу красят яйца.',
      },
      {
        sr: 'Veliki post',
        ru: 'Великий пост',
        example: 'Veliki post traje 48 dana. — Великий пост длится 48 дней.',
      },
      {
        sr: 'farbati jaja',
        ru: 'красить яйца',
        example: 'Deca vole da farbaju jaja u razne boje. — Дети любят красить яйца в разные цвета.',
      },
      {
        sr: 'farbano jaje',
        ru: 'крашеное яйцо',
        example: 'Svako dete dobije farbano jaje. — Каждый ребёнок получает крашеное яйцо.',
      },
      {
        sr: 'čuvarkuća',
        ru: 'чуваркуча (первое красное яйцо, хранимое в доме)',
        example: 'Prvo jaje je crveno i zove se čuvarkuća. — Первое яйцо красное и называется чуваркуча.',
      },
      {
        sr: 'tucati jaja',
        ru: 'биться яйцами (пасхальная игра)',
        example: 'Na Vaskrs se deca igraju i tucaju jajima. — На Пасху дети играют и бьются яйцами.',
      },
      {
        sr: 'jagnjetina',
        ru: 'баранина',
        example: 'Za vaskršnji ručak često se peče jagnjetina. — На пасхальный обед часто жарят баранину.',
      },
      {
        sr: 'vaskršnja pogača',
        ru: 'пасхальный хлеб',
        example: 'Domaćica mesi vaskršnju pogaču. — Хозяйка замешивает пасхальный хлеб.',
      },
      {
        sr: 'pozdrav',
        ru: 'приветствие',
        example: 'Na Vaskrs se ljudi pozdravljaju posebnim pozdravom. — На Пасху люди приветствуют друг друга особым приветствием.',
      },
      {
        sr: 'vaskrsnuti',
        ru: 'воскреснуть',
        example: 'Hristos je vaskrsnuo trećeg dana. — Христос воскрес на третий день.',
      },
      {
        sr: 'osveštati jaja',
        ru: 'освятить яйца',
        example: 'Jaja se nose u crkvu da se osveštaju. — Яйца несут в церковь, чтобы освятить.',
      },
      {
        sr: 'korpa',
        ru: 'корзина',
        example: 'U korpi se nose jaja i kolač u crkvu. — В корзине несут яйца и пирог в церковь.',
      },
      {
        sr: 'crveno jaje',
        ru: 'красное яйцо',
        example: 'Crveno jaje je simbol krvi i života. — Красное яйцо — символ крови и жизни.',
      },
    ],
    phrases: [
      { sr: 'Hristos vaskrse!', ru: 'Христос воскрес!' },
      { sr: 'Vaistinu vaskrse!', ru: 'Воистину воскрес!' },
      { sr: 'Srećan Vaskrs!', ru: 'Счастливой Пасхи!' },
      { sr: 'Na Vaskrs se farbaju jaja u razne boje.', ru: 'На Пасху красят яйца в разные цвета.' },
      { sr: 'Prvo jaje se oboji u crveno i zove se čuvarkuća.', ru: 'Первое яйцо красят в красный цвет, и оно называется чуваркуча.' },
      { sr: 'Deca se igraju tucanjem jaja na Vaskrs.', ru: 'Дети играют на Пасху в битьё яйцами.' },
      { sr: 'Za vaskršnji ručak spremaju se jagnjetina i pogača.', ru: 'На пасхальный обед готовят баранину и хлеб.' },
      { sr: 'Na Vaskrs se ide u crkvu i osveštavaju se jaja.', ru: 'На Пасху ходят в церковь и освящают яйца.' },
      { sr: 'Vaskrs se slavi u krugu porodice.', ru: 'Пасху празднуют в кругу семьи.' },
      { sr: 'Ljudi se na Vaskrs posećuju i daruju farbanim jajima.', ru: 'На Пасху люди ходят друг к другу в гости и дарят крашеные яйца.' },
      { sr: 'Veliki post traje 48 dana i završava se na Vaskrs.', ru: 'Великий пост длится 48 дней и заканчивается на Пасху.' },
      { sr: 'Vaskrs je uvek u nedelju, ali datum se menja svake godine.', ru: 'Пасха всегда в воскресенье, но дата меняется каждый год.' },
    ],
    cultureNotes: [
      {
        sr: 'Vaskrs je najveći hrišćanski praznik i uvek pada u nedelju. Datum se menja svake godine i računa se po crkvenom kalendaru.',
        ru: 'Пасха — самый большой христианский праздник, и она всегда приходится на воскресенье. Дата меняется каждый год и рассчитывается по церковному календарю.',
      },
      {
        sr: 'Veliki post traje 48 dana i završava se Vaskrsom. Jaja se farbaju na Veliki petak ili u Veliku subotu, a prvo jaje uvek bude crveno.',
        ru: 'Великий пост длится 48 дней и завершается Пасхой. Яйца красят в Страстную пятницу или Великую субботу, а первое яйцо всегда бывает красным.',
      },
      {
        sr: 'Prvo jaje obojeno u crveno zove se čuvarkuća. Veruje se da štiti kuću, pa se u mnogim domovima čuva cele godine.',
        ru: 'Первое яйцо, окрашенное в красный цвет, называется чуваркуча. Считается, что оно защищает дом, поэтому во многих домах его хранят весь год.',
      },
      {
        sr: 'Na Vaskrs se ljudi pozdravljaju rečima „Hristos vaskrse!" i odgovaraju: „Vaistinu vaskrse!"',
        ru: 'На Пасху люди приветствуют друг друга словами «Христос воскресе!» и отвечают: «Воистину воскресе!»',
      },
      {
        sr: 'Tucanje jajima je omiljena igra na Vaskrs: dva se jajeta udaraju jedno o drugo, a pobednik je onaj čije jaje ostane neoštećeno.',
        ru: 'Битьё яйцами — любимая пасхальная игра: два яйца ударяют друг о друга, и побеждает тот, чьё яйцо останется целым.',
      },
      {
        sr: 'Za vaskršnji ručak na stolu su jagnjetina, pogača, farbana jaja i mladi luk. Porodica i prijatelji se posećuju i daruju jajima.',
        ru: 'На пасхальном обеде на столе — баранина, хлеб, крашеные яйца и молодой лук. Родные и друзья ходят друг к другу в гости и дарят яйца.',
      },
    ],
    trainerTopics: [
      { id: 'beginner-15', titleRu: 'Единственное и множественное число' },
      { id: 'elementary-07', titleRu: 'Родительный падеж (генитив)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'praznici',
    titleRu: 'Государственные праздники Сербии',
    titleSr: 'Državni praznici Srbije',
    icon: 'holidays',
    cefr: 'B1',
    descriptionRu: 'Нерабочие и рабочие праздники: Сретенье, День государственности, Видовдан, Савиндан и другие даты.',
    vocabThemeIds: [
      'core-25-общество-и-право',
      'core-26-культура-и-религия',
      'core-15-числа-время-и-меры',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    extraWords: [
      {
        sr: 'državni praznik',
        ru: 'государственный праздник',
        example: 'U Srbiji ima više državnih praznika. — В Сербии несколько государственных праздников.',
      },
      {
        sr: 'neradni dan',
        ru: 'нерабочий день',
        example: 'Nova godina je neradni dan. — Новый год — нерабочий день.',
      },
      {
        sr: 'Sretenje',
        ru: 'Сретенье (15 февраля)',
        example: 'Sretenje je 15. februara. — Сретенье — 15 февраля.',
      },
      {
        sr: 'Dan državnosti',
        ru: 'День государственности',
        example: 'Dan državnosti se slavi 15. i 16. februara. — День государственности отмечают 15 и 16 февраля.',
      },
      {
        sr: 'Praznik rada',
        ru: 'Праздник труда (1 мая)',
        example: 'Prvi maj je Praznik rada. — Первое мая — Праздник труда.',
      },
      {
        sr: 'Prvi maj',
        ru: 'Первое мая',
        example: 'Na Prvi maj ljudi idu na izlet. — На Первое мая люди едут за город.',
      },
      {
        sr: 'Dan pobede',
        ru: 'День Победы (9 мая)',
        example: 'Dan pobede se obeležava 9. maja. — День Победы отмечают 9 мая.',
      },
      {
        sr: 'Dan primirja',
        ru: 'День перемирия (11 ноября)',
        example: 'Dan primirja je 11. novembra. — День перемирия — 11 ноября.',
      },
      {
        sr: 'Vidovdan',
        ru: 'Видовдан (28 июня)',
        example: 'Vidovdan je 28. juna. — Видовдан — 28 июня.',
      },
      {
        sr: 'Savindan',
        ru: 'Савиндан (27 января)',
        example: 'Savindan je školska slava. — Савиндан — школьная слава.',
      },
      {
        sr: 'Dan Ćirila i Metodija',
        ru: 'День Кирилла и Мефодия (24 мая)',
        example: 'Dan Ćirila i Metodija je 24. maja. — День Кирилла и Мефодия — 24 мая.',
      },
      {
        sr: 'obeležiti',
        ru: 'отметить (праздник, дату)',
        example: 'Taj dan se obeležava svake godine. — Этот день отмечают каждый год.',
      },
      {
        sr: 'proslaviti',
        ru: 'отпраздновать',
        example: 'Kako ćeš proslaviti rođendan? — Как ты отпразднуешь день рождения?',
      },
      {
        sr: 'roštilj',
        ru: 'барбекю, гриль',
        example: 'Za Prvi maj pravimo roštilj u prirodi. — На Первое мая мы жарим барбекю на природе.',
      },
      {
        sr: 'izlet',
        ru: 'загородная прогулка, пикник',
        example: 'U nedelju idemo na izlet. — В воскресенье мы едем на пикник.',
      },
    ],
    phrases: [
      { sr: 'Koji su neradni praznici u Srbiji?', ru: 'Какие нерабочие праздники есть в Сербии?' },
      { sr: 'Božić, Prvi maj i Dan primirja su neradni.', ru: 'Рождество, Первое мая и День перемирия — нерабочие.' },
      { sr: 'Dan državnosti se slavi 15. i 16. februara.', ru: 'День государственности отмечают 15 и 16 февраля.' },
      { sr: 'Sretenje je znak sećanja na Prvi srpski ustanak.', ru: 'Сретенье — память о Первом сербском восстании.' },
      { sr: 'Za Prvi maj idemo na izlet i roštilj.', ru: 'На Первое мая мы едем на пикник и барбекю.' },
      { sr: 'Dan primirja se obeležava 11. novembra.', ru: 'День перемирия отмечают 11 ноября.' },
      { sr: 'Vidovdan se slavi 28. juna.', ru: 'Видовдан отмечают 28 июня.' },
      { sr: 'Savindan se slavi kao školska slava.', ru: 'Савиндан отмечают как школьную славу.' },
      { sr: 'Dan Ćirila i Metodija je 24. maja.', ru: 'День Кирилла и Мефодия — 24 мая.' },
      { sr: 'Neki praznici su neradni, a neki radni.', ru: 'Некоторые праздники нерабочие, а некоторые рабочие.' },
      { sr: 'Za praznike se šalju čestitke rodbini i prijateljima.', ru: 'На праздники родне и друзьям отправляют поздравления.' },
      { sr: 'Dan srpskog jedinstva se slavi 15. septembra.', ru: 'День сербского единства отмечают 15 сентября.' },
    ],
    cultureNotes: [
      {
        sr: 'U Srbiji se državni praznici dele na neradne i radne. Neradni su Nova godina (1. i 2. januar), Božić (7. januar), Dan državnosti (15. i 16. februar), Veliki petak, Vaskrs i Vaskrsni ponedeljak, Prvi maj (1. i 2. maj) i Dan primirja (11. novembar).',
        ru: 'В Сербии государственные праздники делятся на нерабочие и рабочие. Нерабочие — Новый год (1 и 2 января), Рождество (7 января), День государственности (15 и 16 февраля), Страстная пятница, Пасха и Пасхальный понедельник, Первое мая (1 и 2 мая) и День перемирия (11 ноября).',
      },
      {
        sr: 'Dan državnosti se slavi na Sretenje, 15. i 16. februara, u sećanje na Prvi srpski ustanak (1804) i donošenje Sretenjskog ustava (1835).',
        ru: 'День государственности отмечают на Сретенье, 15 и 16 февраля, в память о Первом сербском восстании (1804) и принятии Сретенского устава (1835).',
      },
      {
        sr: 'Među radnim praznicima su Savindan (27. januar), Dan pobede (9. maj), Dan Ćirila i Metodija (24. maj), Vidovdan (28. jun), Dan srpskog jedinstva, slobode i nacionalne zastave (15. septembar) i drugi.',
        ru: 'Среди рабочих праздников — Савиндан (27 января), День Победы (9 мая), День Кирилла и Мефодия (24 мая), Видовдан (28 июня), День сербского единства, свободы и национального флага (15 сентября) и другие.',
      },
      {
        sr: 'Savindan je 27. januara i slavi se kao školska slava: u školama se priređuju priredbe i dele se nagrade učenicima.',
        ru: 'Савиндан — 27 января, его празднуют как школьную славу: в школах устраивают концерты и вручают награды ученикам.',
      },
      {
        sr: 'Pravoslavni vernici imaju pravo na slobodan dan na prvi dan svoje krsne slave, a pripadnici drugih verskih zajednica imaju pravo na svoje velike verske praznike.',
        ru: 'Православные верующие имеют право на выходной в первый день своей крсной славы, а представители других религиозных общин — на свои крупные религиозные праздники.',
      },
      {
        sr: 'Dan primirja u Prvom svetskom ratu obeležava se 11. novembra, na dan kada je 1918. godine završen Prvi svetski rat. Srbija je u tom ratu izgubila veliki deo stanovništva, pa se ovaj dan obeležava sa posebnim pijetetom.',
        ru: 'День перемирия в Первой мировой войне отмечают 11 ноября, в день завершения Первой мировой войны в 1918 году. Сербия потеряла в той войне значительную часть населения, поэтому этот день отмечают с особым почтением.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-24', titleRu: 'Числительные и существительные' },
      { id: 'elementary-09', titleRu: 'Предложный падеж (локатив)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'gosti',
    titleRu: 'В гостях: подарки и поздравления',
    titleSr: 'Kod Srbina u goste',
    icon: 'gifts',
    cefr: 'A2→B1',
    descriptionRu: 'Что принести в подарок, как поздравить, кого приглашают и как ведут себя за столом.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-16-чувства-характер-и-общение',
      'core-1-еда-и-кухня',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 20,
    extraWords: [
      {
        sr: 'gostoprimstvo',
        ru: 'гостеприимство',
        example: 'Gostoprimstvo je važna osobina srpskog naroda. — Гостеприимство — важная черта сербского народа.',
      },
      {
        sr: 'doći u goste',
        ru: 'прийти в гости',
        example: 'Došli smo u goste kod prijatelja. — Мы пришли в гости к друзьям.',
      },
      {
        sr: 'pozvati',
        ru: 'пригласить',
        example: 'Pozvali su nas na slavu. — Они пригласили нас на славу.',
      },
      {
        sr: 'pozivnica',
        ru: 'приглашение (открытка)',
        example: 'Dobili smo pozivnicu za svadbu. — Мы получили приглашение на свадьбу.',
      },
      {
        sr: 'praznih ruku',
        ru: 'с пустыми руками',
        example: 'Gost ne dolazi praznih ruku. — Гость не приходит с пустыми руками.',
      },
      {
        sr: 'kolač',
        ru: 'пирог, сладкая выпечка',
        example: 'Za goste smo kupili kolač. — Для гостей мы купили пирог.',
      },
      {
        sr: 'slatkiši',
        ru: 'сладости',
        example: 'Gosti su deci doneli slatkiše. — Гости принесли детям сладости.',
      },
      {
        sr: 'cveće',
        ru: 'цветы',
        example: 'Za domaćicu smo doneli cveće. — Хозяйке мы принесли цветы.',
      },
      {
        sr: 'nazdraviti',
        ru: 'провозгласить тост',
        example: 'Pre jela domaćin nazdravi gostima. — Перед едой хозяин провозглашает тост за гостей.',
      },
      {
        sr: 'prijatno',
        ru: 'приятного аппетита',
        example: 'Domaćica kaže: „Prijatno!" — Хозяйка говорит: «Приятного аппетита!»',
      },
      {
        sr: 'dobrodošli',
        ru: 'добро пожаловать',
        example: 'Dobrodošli! Izvolite, sedite. — Добро пожаловать! Проходите, садитесь.',
      },
      {
        sr: 'posluženje',
        ru: 'угощение',
        example: 'Domaćin iznosi posluženje za goste. — Хозяин выносит угощение для гостей.',
      },
      {
        sr: 'ispratiti',
        ru: 'проводить (гостя)',
        example: 'Domaćin će ispratiti goste do vrata. — Хозяин проводит гостей до двери.',
      },
      {
        sr: 'doviđenja',
        ru: 'до свидания',
        example: 'Gosti kažu „Doviđenja" i zahvaljuju na gostoprimstvu. — Гости говорят «До свидания» и благодарят за гостеприимство.',
      },
      {
        sr: 'čestitati',
        ru: 'поздравлять',
        example: 'Čestita se slava, rođendan, Božić i Nova godina. — Поздравляют со славой, днём рождения, Рождеством и Новым годом.',
      },
      {
        sr: 'svadba',
        ru: 'свадьба',
        example: 'Na svadbu se pozivaju rodbina, kumovi i prijatelji. — На свадьбу приглашают родню, крёстных и друзей.',
      },
    ],
    phrases: [
      { sr: 'Dobar dan! Dobrodošli! Izvolite, sedite.', ru: 'Добрый день! Добро пожаловать! Проходите, садитесь.' },
      { sr: 'Doneli smo vam mali poklon.', ru: 'Мы принесли вам небольшой подарок.' },
      { sr: 'Hvala, niste trebali!', ru: 'Спасибо, не стоило!' },
      { sr: 'Gost ne dolazi praznih ruku: donosi cveće, kolač ili vino.', ru: 'Гость не приходит с пустыми руками: приносит цветы, пирог или вино.' },
      { sr: 'Pozvali smo rodbinu, kumove, prijatelje i komšije.', ru: 'Мы позвали родню, крёстных, друзей и соседей.' },
      { sr: 'Koji ti je svetac? Dođi nam na slavu!', ru: 'Кто твой святой покровитель? Приходи к нам на славу!' },
      { sr: 'Čestitam ti rođendan i želim sve najbolje!', ru: 'Поздравляю тебя с днём рождения и желаю всего наилучшего!' },
      { sr: 'Srećna slava! Srećan Božić! Srećna Nova godina!', ru: 'С праздником славы! С Рождеством! С Новым годом!' },
      { sr: 'Za sto se sedne, pa domaćin nazdravi: „Živeli!"', ru: 'Усаживаются за стол, и хозяин провозглашает тост: «Будьте здоровы!»' },
      { sr: 'Prijatno! Poslužite se.', ru: 'Приятного аппетита! Угощайтесь.' },
      { sr: 'Hvala na gostoprimstvu i na divnom ručku!', ru: 'Спасибо за гостеприимство и прекрасный обед!' },
      { sr: 'Gosti se uvek ispraćaju do vrata.', ru: 'Гостей всегда провожают до двери.' },
    ],
    cultureNotes: [
      {
        sr: 'U Srbiji se gost uvek dočeka sa osmehom i kafom. Domaćin će pre ručka izneti kafu, sok ili rakiju, a gost se nikada ne ostavlja bez ponude.',
        ru: 'В Сербии гостя всегда встречают с улыбкой и кофе. Перед обедом хозяин вынесет кофе, сок или ракию, а гостя никогда не оставляют без угощения.',
      },
      {
        sr: 'Gost u goste ne dolazi praznih ruku. Za slavu, rođendan ili Božić donose se kolač, vino, slatkiši ili cveće, a za Vaskrs farbana jaja.',
        ru: 'В гости не приходят с пустыми руками. На славу, день рождения или Рождество приносят пирог, вино, сладости или цветы, а на Пасху — крашеные яйца.',
      },
      {
        sr: 'Na slavu se pozivaju rodbina, kumovi, prijatelji, komšije i kolege. Slava je otvorena za goste tokom celog dana, a domaćin nikome ne štedi ni hranu ni piće.',
        ru: 'На славу приглашают родню, крёстных, друзей, соседей и коллег. Слава открыта для гостей весь день, и хозяин ни для кого не жалеет ни еды, ни напитков.',
      },
      {
        sr: 'Kada se nazdravlja, kaže se „Živeli!" ili „U zdravlje!", a čaše se dignu prema onome kome se nazdravlja.',
        ru: 'Когда провозглашают тост, говорят «Живели!» или «У здравлье!», а бокалы поднимают в сторону того, за кого пьют.',
      },
      {
        sr: 'Kod Srba se ceni gostoprimstvo: domaćin će ponuditi i ono što nema, a gost treba da pohvali hranu i zahvali na ručku. Na odlasku gost kaže „Hvala na gostoprimstvu", a domaćin ga isprati do vrata.',
        ru: 'У сербов ценят гостеприимство: хозяин предложит даже то, чего у него нет, а гость должен похвалить еду и поблагодарить за обед. Уходя, гость говорит «Хвала на гостопримству», а хозяин провожает его до двери.',
      },
      {
        sr: 'Za praznike se čestitke šalju rodbini, prijateljima i kolegama. Čestita se slava, Božić, Nova godina, Vaskrs i rođendan, a za svadbu i krštenje se dobija pozivnica.',
        ru: 'На праздники поздравления отправляют родне, друзьям и коллегам. Поздравляют со славой, Рождеством, Новым годом, Пасхой и днём рождения, а на свадьбу и крещение получают приглашение.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-08', titleRu: 'Дательный падеж (датив)' },
      { id: 'elementary-03', titleRu: 'Императив' },
    ],
    practiceSize: 12,
  },
  {
    id: 'bogojavljenje',
    titleRu: 'Богоявление и Крстовдан',
    titleSr: 'Bogojavljenje i Krstovdan',
    icon: 'epiphany',
    cefr: 'A2→B1',
    descriptionRu: 'Крещенские праздники 18–19 января: освящение воды, крестный ход, заплыв за крестом и поздравления.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-8-природа-и-погода',
      'core-15-числа-время-и-меры',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 30,
    extraWords: [
      {
        sr: 'Bogojavljenje',
        ru: 'Богоявление (19 января)',
        example: 'Bogojavljenje se slavi 19. januara. — Богоявление отмечают 19 января.',
      },
      {
        sr: 'Krstovdan',
        ru: 'Крстовдан (18 января, канун Богоявления)',
        example: 'Krstovdan je dan pre Bogojavljenja. — Крстовдан — день перед Богоявлением.',
      },
      {
        sr: 'bogojavljenska vodica',
        ru: 'богоявленская (крещенская) вода',
        example: 'Bogojavljenska vodica se nosi kući u flašici. — Богоявленскую воду приносят домой в бутылочке.',
      },
      {
        sr: 'osveštati vodu',
        ru: 'освятить воду',
        example: 'Sveštenik osveštava vodu na Bogojavljenje. — Священник освящает воду на Богоявление.',
      },
      {
        sr: 'Časni krst',
        ru: 'Часный крест (крест, который ловят в воде)',
        example: 'Pobednik izvlači Časni krst iz reke. — Победитель вытаскивает Часный крест из реки.',
      },
      {
        sr: 'plivanje za Časni krst',
        ru: 'заплыв за Часным крестом',
        example: 'Plivanje za Časni krst je glavni običaj na Bogojavljenje. — Заплыв за Часным крестом — главный обычай на Богоявление.',
      },
      {
        sr: 'plivač',
        ru: 'пловец',
        example: 'Plivači ulaze u hladnu reku. — Пловцы входят в холодную реку.',
      },
      {
        sr: 'ledena voda',
        ru: 'ледяная вода',
        example: 'Voda je ledena, ali plivači su hrabri. — Вода ледяная, но пловцы храбры.',
      },
      {
        sr: 'krst',
        ru: 'крест',
        example: 'Sveštenik baca krst u reku. — Священник бросает крест в реку.',
      },
      {
        sr: 'sveštenik',
        ru: 'священник',
        example: 'Sveštenik predvodi litiju do reke. — Священник возглавляет крестный ход к реке.',
      },
      {
        sr: 'litija',
        ru: 'крестный ход',
        example: 'Litija prolazi kroz grad do reke. — Крестный ход проходит через город к реке.',
      },
      {
        sr: 'blagoslov',
        ru: 'благословение',
        example: 'Sveštenik daje blagoslov vernicima. — Священник даёт благословение верующим.',
      },
      {
        sr: 'vernik',
        ru: 'верующий',
        example: 'Vernici dolaze u crkvu na Bogojavljenje. — Верующие приходят в церковь на Богоявление.',
      },
      {
        sr: 'čestitka',
        ru: 'поздравление, открытка',
        example: 'Na Bogojavljenje se šalju čestitke. — На Богоявление отправляют поздравления.',
      },
      {
        sr: 'zimsko kupanje',
        ru: 'зимнее купание',
        example: 'Zimsko kupanje na Bogojavljenje privlači hrabre. — Зимнее купание на Богоявление привлекает смельчаков.',
      },
      {
        sr: 'pravoslavni praznik',
        ru: 'православный праздник',
        example: 'Bogojavljenje je veliki pravoslavni praznik. — Богоявление — большой православный праздник.',
      },
      {
        sr: 'julijanski kalendar',
        ru: 'юлианский календарь',
        example: 'Srpska crkva koristi julijanski kalendar. — Сербская церковь использует юлианский календарь.',
      },
      {
        sr: 'božićni praznici',
        ru: 'рождественские праздники',
        example: 'Bogojavljenje je jedan od božićnih praznika. — Богоявление — один из рождественских праздников.',
      },
      {
        sr: 'osveštana voda',
        ru: 'освящённая вода',
        example: 'Ljudi piju osveštanu vodu na Bogojavljenje. — Люди пьют освящённую воду на Богоявление.',
      },
      {
        sr: 'flašica',
        ru: 'бутылочка',
        example: 'Vodicu čuvamo u maloj flašici. — Водичку храним в маленькой бутылочке.',
      },
      {
        sr: 'bunar',
        ru: 'колодец',
        example: 'U nekim selima se osveštava i voda iz bunara. — В некоторых сёлах освящают и воду из колодца.',
      },
      {
        sr: 'izvor',
        ru: 'родник, источник',
        example: 'U selima se voda često uzima sa izvora. — В сёлах воду часто берут из родника.',
      },
      {
        sr: 'jezero',
        ru: 'озеро',
        example: 'Časni krst se baca u reku ili jezero. — Часный крест бросают в реку или озеро.',
      },
      {
        sr: 'obala',
        ru: 'берег',
        example: 'Na obali se okupljaju gledaoci. — На берегу собираются зрители.',
      },
      {
        sr: 'čamac',
        ru: 'лодка',
        example: 'Iz čamca se baca krst u vodu. — Из лодки бросают крест в воду.',
      },
      {
        sr: 'led',
        ru: 'лёд',
        example: 'Na reci ponekad ima leda. — На реке иногда есть лёд.',
      },
      {
        sr: 'zima',
        ru: 'зима',
        example: 'Bogojavljenje se slavi usred zime. — Богоявление отмечают посреди зимы.',
      },
      {
        sr: 'hladnoća',
        ru: 'холод',
        example: 'Plivači se ne plaše hladnoće. — Пловцы не боятся холода.',
      },
      {
        sr: 'hrabrost',
        ru: 'смелость, храбрость',
        example: 'Zimsko plivanje traži hrabrost. — Зимнее плавание требует смелости.',
      },
      {
        sr: 'zdravlje',
        ru: 'здоровье',
        example: 'Veruje se da osveštana voda čuva zdravlje. — Считается, что освящённая вода хранит здоровье.',
      },
      {
        sr: 'zaštita',
        ru: 'защита',
        example: 'Vodica se čuva kao zaštita od bolesti. — Водичку хранят как защиту от болезней.',
      },
      {
        sr: 'dvorište',
        ru: 'двор',
        example: 'U nekim krajevima se vodom poškropi dvorište. — В некоторых краях водой окропляют двор.',
      },
      {
        sr: 'molitva',
        ru: 'молитва',
        example: 'Sveštenik čita molitvu nad vodom. — Священник читает молитву над водой.',
      },
      {
        sr: 'krštenje',
        ru: 'крещение',
        example: 'Na Bogojavljenje se slavi krštenje Hristovo. — На Богоявление празднуют крещение Христа.',
      },
      {
        sr: 'tradicija',
        ru: 'традиция',
        example: 'Plivanje za Časni krst je stara tradicija. — Заплыв за Часным крестом — старая традиция.',
      },
    ],
    phrases: [
      { sr: 'Bog se javi!', ru: 'Бог явился!' },
      { sr: 'Vaistinu se javi!', ru: 'Воистину явился!' },
      { sr: 'Srećno Bogojavljenje!', ru: 'С Богоявлением!' },
      { sr: 'Bogojavljenje se slavi 19. januara.', ru: 'Богоявление отмечают 19 января.' },
      { sr: 'Krstovdan je dan pre Bogojavljenja.', ru: 'Крстовдан — день перед Богоявлением.' },
      { sr: 'Na Bogojavljenje se osveštava voda.', ru: 'На Богоявление освящают воду.' },
      { sr: 'Sveštenik baca krst u reku.', ru: 'Священник бросает крест в реку.' },
      { sr: 'Plivači plivaju za Časni krst.', ru: 'Пловцы плывут за Часным крестом.' },
      { sr: 'Pobednik dobija Časni krst i blagoslov.', ru: 'Победитель получает Часный крест и благословение.' },
      { sr: 'Ljudi nose kući bogojavljensku vodicu.', ru: 'Люди несут домой богоявленскую воду.' },
      { sr: 'Voda je ledena, ali plivači su hrabri.', ru: 'Вода ледяная, но пловцы храбры.' },
      { sr: 'Vernici idu u crkvu na litiju.', ru: 'Верующие идут в церковь на крестный ход.' },
      { sr: 'Čestitam ti Bogojavljenje!', ru: 'Поздравляю тебя с Богоявлением!' },
    ],
    cultureNotes: [
      {
        sr: 'Bogojavljenje je hrišćanski praznik koji se u Srbiji slavi 19. januara po julijanskom kalendaru. Dan pre njega je Krstovdan, 18. januar.',
        ru: 'Богоявление — христианский праздник, который в Сербии отмечают 19 января по юлианскому календарю. День перед ним — Крстовдан, 18 января.',
      },
      {
        sr: 'Na Krstovdan se posti i pije osveštana voda, a na Bogojavljenje se u crkvama osveštava voda koja se zove bogojavljenska vodica.',
        ru: 'На Крстовдан постятся и пьют освящённую воду, а на Богоявление в церквях освящают воду, которую называют богоявленской.',
      },
      {
        sr: 'Centralni običaj je plivanje za Časni krst: krst se baca u reku ili jezero, a plivači skaču u hladnu vodu da ga izvuku.',
        ru: 'Главный обычай — заплыв за Часным крестом: крест бросают в реку или озеро, а пловцы прыгают в холодную воду, чтобы его вытащить.',
      },
      {
        sr: 'Pre plivanja kroz grad ide litija do reke, a sveštenik osveštava vodu i baca krst. Veruje se da će pobednik biti srećan i zdrav cele godine.',
        ru: 'Перед заплывом через город идёт крестный ход к реке, а священник освящает воду и бросает крест. Считается, что победитель будет счастлив и здоров весь год.',
      },
      {
        sr: 'Na Bogojavljenje se ljudi pozdravljaju rečima „Bog se javi!” i odgovaraju: „Vaistinu se javi!”',
        ru: 'На Богоявление люди приветствуют друг друга словами «Бог явился!» и отвечают: «Воистину явился!»',
      },
      {
        sr: 'Bogojavljenska vodica se čuva u domu kao lek i zaštita, a u nekim krajevima se njome poškropi kuća i dvorište.',
        ru: 'Богоявленскую воду хранят дома как лекарство и защиту, а в некоторых краях ею окропляют дом и двор.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-06', titleRu: 'Винительный падеж (аккузатив)' },
      { id: 'elementary-09', titleRu: 'Предложный падеж (локатив)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'djurdjevdan',
    titleRu: 'Джурджевдан — весенний праздник',
    titleSr: 'Đurđevdan',
    icon: 'spring',
    cefr: 'A2',
    descriptionRu: 'День Святого Георгия 6 мая: встреча весны, зелень и цветы, утренняя роса, семейная слава и поздравления.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-8-природа-и-погода',
      'core-6-семья-и-люди',
      'core-23-разговорные-фразы',
    ],
    wordLimit: 30,
    extraWords: [
      {
        sr: 'Đurđevdan',
        ru: 'Джурджевдан (день Святого Георгия, 6 мая)',
        example: 'Đurđevdan se slavi 6. maja. — Джурджевдан отмечают 6 мая.',
      },
      {
        sr: 'Sveti Đorđe',
        ru: 'Святой Георгий',
        example: 'Sveti Đorđe je zaštitnik mnogih porodica. — Святой Георгий — покровитель многих семей.',
      },
      {
        sr: 'proleće',
        ru: 'весна',
        example: 'Đurđevdan je pravi prolećni praznik. — Джурджевдан — настоящий весенний праздник.',
      },
      {
        sr: 'zelenilo',
        ru: 'зелень',
        example: 'Kuća se kiti zelenilom i cvećem. — Дом украшают зеленью и цветами.',
      },
      {
        sr: 'đurđevak',
        ru: 'ландыш',
        example: 'Đurđevak cveta u proleće. — Ландыш цветёт весной.',
      },
      {
        sr: 'venac',
        ru: 'венок',
        example: 'Deca pletu vence od prolećnog cveća. — Дети плетут венки из весенних цветов.',
      },
      {
        sr: 'kititi',
        ru: 'украшать, наряжать',
        example: 'Na Đurđevdan se kuća i kapija kite zelenilom. — На Джурджевдан дом и ворота украшают зеленью.',
      },
      {
        sr: 'rosa',
        ru: 'роса',
        example: 'Devojke se ujutru umivaju rosom. — Девушки утром умываются росой.',
      },
      {
        sr: 'u ranu zoru',
        ru: 'на рассвете, рано утром',
        example: 'Ljudi ustaju u ranu zoru i idu u prirodu. — Люди встают на рассвете и идут на природу.',
      },
      {
        sr: 'prolećna pesma',
        ru: 'весенняя песня',
        example: 'Na Đurđevdan se pevaju prolećne pesme. — На Джурджевдан поют весенние песни.',
      },
      {
        sr: 'uranak',
        ru: 'уранак (ранний весенний выход на природу)',
        example: 'Uranak je rano ustajanje na Đurđevdan. — Уранак — ранний подъём на Джурджевдан.',
      },
      {
        sr: 'kapija',
        ru: 'ворота',
        example: 'Kapija se kiti zelenim grančicama. — Ворота украшают зелёными веточками.',
      },
      {
        sr: 'grančica',
        ru: 'веточка',
        example: 'Ljudi nose kući mlade grančice. — Люди приносят домой молодые веточки.',
      },
      {
        sr: 'zaštitnik',
        ru: 'покровитель, защитник',
        example: 'Sveti Đorđe je zaštitnik doma. — Святой Георгий — покровитель дома.',
      },
      {
        sr: 'jagnjetina',
        ru: 'баранина',
        example: 'Za Đurđevdan se često peče jagnjetina. — На Джурджевдан часто жарят баранину.',
      },
      {
        sr: 'prolećni praznik',
        ru: 'весенний праздник',
        example: 'Đurđevdan je omiljen prolećni praznik. — Джурджевдан — любимый весенний праздник.',
      },
      {
        sr: 'priroda',
        ru: 'природа',
        example: 'Na Đurđevdan ljudi izlaze u prirodu. — На Джурджевдан люди выходят на природу.',
      },
      {
        sr: 'livada',
        ru: 'луг',
        example: 'Deca trče po livadi i beru cveće. — Дети бегают по лугу и собирают цветы.',
      },
      {
        sr: 'šuma',
        ru: 'лес',
        example: 'U šumi na Đurđevdan sve zeleni. — В лесу на Джурджевдан всё зеленеет.',
      },
      {
        sr: 'trava',
        ru: 'трава',
        example: 'Jutarnja rosa leži na travi. — Утренняя роса лежит на траве.',
      },
      {
        sr: 'cvet',
        ru: 'цветок',
        example: 'Prvi prolećni cvet je znak buđenja prirode. — Первый весенний цветок — знак пробуждения природы.',
      },
      {
        sr: 'grana',
        ru: 'ветка',
        example: 'Nose kući mlade grane sa lišćem. — Домой приносят молодые ветки с листьями.',
      },
      {
        sr: 'lišće',
        ru: 'листва',
        example: 'Drveće dobija novo zeleno lišće. — Деревья покрываются новой зелёной листвой.',
      },
      {
        sr: 'sunce',
        ru: 'солнце',
        example: 'Na Đurđevdan sunce sija jače. — На Джурджевдан солнце светит ярче.',
      },
      {
        sr: 'svitanje',
        ru: 'рассвет',
        example: 'Uranak počinje pre svitanja. — Уранак начинается до рассвета.',
      },
      {
        sr: 'običaj',
        ru: 'обычай',
        example: 'Pletenje venaca je stari prolećni običaj. — Плетение венков — старый весенний обычай.',
      },
      {
        sr: 'zdravlje',
        ru: 'здоровье',
        example: 'Na Đurđevdan se želi zdravlje i sreća. — На Джурджевдан желают здоровья и счастья.',
      },
      {
        sr: 'sreća',
        ru: 'счастье',
        example: 'Veruje se da rosa donosi sreću i lepotu. — Считается, что роса приносит счастье и красоту.',
      },
      {
        sr: 'lepota',
        ru: 'красота',
        example: 'Devojke veruju da rosa čuva lepotu. — Девушки верят, что роса сохраняет красоту.',
      },
      {
        sr: 'buđenje',
        ru: 'пробуждение',
        example: 'Đurđevdan je praznik buđenja prirode. — Джурджевдан — праздник пробуждения природы.',
      },
      {
        sr: 'cvetanje',
        ru: 'цветение',
        example: 'U proleće počinje cvetanje voća. — Весной начинается цветение фруктовых деревьев.',
      },
      {
        sr: 'slavska trpeza',
        ru: 'славский стол',
        example: 'Za slavsku trpezu domaćini spremaju mnogo jela. — Для славского стола хозяева готовят много блюд.',
      },
      {
        sr: 'gozba',
        ru: 'пир, угощение',
        example: 'Na Đurđevdan se priređuje vesela gozba. — На Джурджевдан устраивают весёлый пир.',
      },
      {
        sr: 'muzika',
        ru: 'музыка',
        example: 'Na proslavi svira vesela muzika. — На торжестве играет весёлая музыка.',
      },
      {
        sr: 'pesma',
        ru: 'песня',
        example: 'Mladi pevaju veselu pesmu. — Молодые поют весёлую песню.',
      },
      {
        sr: 'miris',
        ru: 'запах, аромат',
        example: 'U vazduhu se oseća miris proleća. — В воздухе чувствуется запах весны.',
      },
      {
        sr: 'čestitati',
        ru: 'поздравлять',
        example: 'Prijatelji čestitaju Đurđevdan. — Друзья поздравляют с Джурджевданом.',
      },
      {
        sr: 'slava',
        ru: 'слава (семейный праздник)',
        example: 'Mnoge porodice slave Đurđevdan kao slavu. — Многие семьи празднуют Джурджевдан как славу.',
      },
    ],
    phrases: [
      { sr: 'Srećan Đurđevdan!', ru: 'С Джурджевданом!' },
      { sr: 'Đurđevdan se slavi 6. maja.', ru: 'Джурджевдан отмечают 6 мая.' },
      { sr: 'Sveti Đorđe je zaštitnik mnogih porodica.', ru: 'Святой Георгий — покровитель многих семей.' },
      { sr: 'Na Đurđevdan se kiti kuća zelenilom i cvećem.', ru: 'На Джурджевдан дом украшают зеленью и цветами.' },
      { sr: 'Kapija se kiti zelenim grančicama.', ru: 'Ворота украшают зелёными веточками.' },
      { sr: 'Devojke se ujutru umivaju rosom.', ru: 'Девушки утром умываются росой.' },
      { sr: 'Ljudi ustaju u ranu zoru.', ru: 'Люди встают на рассвете.' },
      { sr: 'Deca pletu vence od prolećnog cveća.', ru: 'Дети плетут венки из весенних цветов.' },
      { sr: 'U proleće sve cveta i miriše.', ru: 'Весной всё цветёт и благоухает.' },
      { sr: 'Za Đurđevdan se često peče jagnjetina.', ru: 'На Джурджевдан часто жарят баранину.' },
      { sr: 'Na Đurđevdan se pevaju prolećne pesme.', ru: 'На Джурджевдан поют весенние песни.' },
      { sr: 'Đurđevdan je slava mnogih srpskih porodica.', ru: 'Джурджевдан — слава многих сербских семей.' },
    ],
    cultureNotes: [
      {
        sr: 'Đurđevdan, posvećen Svetom Đorđu, u Srbiji se slavi 6. maja po julijanskom kalendaru i smatra se jednim od najvećih prolećnih praznika.',
        ru: 'Джурджевдан, посвящённый Святому Георгию, в Сербии отмечают 6 мая по юлианскому календарю и считают одним из главных весенних праздников.',
      },
      {
        sr: 'Đurđevdan je i krsna slava mnogih srpskih porodica, pa se tog dana domaćini raduju gostima i spremaju slavsku trpezu.',
        ru: 'Джурджевдан — ещё и крсна слава многих сербских семей, поэтому в этот день хозяева рады гостям и готовят славский стол.',
      },
      {
        sr: 'Na Đurđevdan se od ranog jutra ide u prirodu: ljudi se umivaju jutarnjom rosom, a devojke pletu vence od prolećnog cveća.',
        ru: 'На Джурджевдан с раннего утра выходят на природу: люди умываются утренней росой, а девушки плетут венки из весенних цветов.',
      },
      {
        sr: 'Kuće i kapije se kite zelenilom i mladim grančicama, a deca pletu vence i nose ih kući kao znak proleća.',
        ru: 'Дома и ворота украшают зеленью и молодыми веточками, а дети плетут венки и приносят их домой как знак весны.',
      },
      {
        sr: 'Uranak je običaj ranog ustajanja na Đurđevdan: porodica izlazi u dvorište ili prirodu pre izlaska sunca da dočeka proleće.',
        ru: 'Уранак — обычай раннего подъёма на Джурджевдан: семья выходит во двор или на природу до восхода солнца, чтобы встретить весну.',
      },
      {
        sr: 'Za Đurđevdan se često peče jagnjetina, a mladi i gosti pevaju prolećne pesme. Veruje se da ovaj dan donosi zdravlje, sreću i dobru žetvu.',
        ru: 'На Джурджевдан часто жарят баранину, а молодёжь и гости поют весенние песни. Считается, что этот день приносит здоровье, счастье и хороший урожай.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-06', titleRu: 'Винительный падеж (аккузатив)' },
      { id: 'elementary-10', titleRu: 'Творительный падеж (инструментал)' },
    ],
    practiceSize: 12,
  },
  {
    id: 'letnji-praznici',
    titleRu: 'Летние славы и праздники',
    titleSr: 'Letnje slave i praznici',
    icon: 'summer',
    cefr: 'B1',
    descriptionRu: 'Ивандан, Петровдан, Илиндан, Преображение и Велика Госпојина: даты, обычаи, виноград и летние славы.',
    vocabThemeIds: [
      'core-26-культура-и-религия',
      'core-8-природа-и-погода',
      'core-15-числа-время-и-меры',
      'core-1-еда-и-кухня',
      'core-6-семья-и-люди',
    ],
    wordLimit: 30,
    extraWords: [
      {
        sr: 'Ivanjdan',
        ru: 'Ивандан (день Иоанна Предтечи, 7 июля)',
        example: 'Ivanjdan se slavi 7. jula. — Ивандан отмечают 7 июля.',
      },
      {
        sr: 'Petrovdan',
        ru: 'Петровдан (день Петра и Павла, 12 июля)',
        example: 'Petrovdan se slavi 12. jula. — Петровдан отмечают 12 июля.',
      },
      {
        sr: 'Ilindan',
        ru: 'Илиндан (день Святого Илии, 2 августа)',
        example: 'Ilindan je 2. avgusta. — Илиндан — 2 августа.',
      },
      {
        sr: 'Preobraženje',
        ru: 'Преображение (19 августа)',
        example: 'Preobraženje se slavi 19. avgusta. — Преображение отмечают 19 августа.',
      },
      {
        sr: 'Velika Gospojina',
        ru: 'Велика Госпојина (Успение Богородицы, 28 августа)',
        example: 'Velika Gospojina je 28. avgusta. — Велика Госпојина — 28 августа.',
      },
      {
        sr: 'letnja slava',
        ru: 'летняя слава',
        example: 'Mnoge porodice imaju letnju slavu. — У многих семей есть летняя слава.',
      },
      {
        sr: 'ivanjske vatre',
        ru: 'иваньские костры',
        example: 'Na Ivanjdan se pale ivanjske vatre. — На Ивандан зажигают иваньские костры.',
      },
      {
        sr: 'ivanjske travke',
        ru: 'иваньские травы',
        example: 'Na Ivanjdan se beru ivanjske travke i pletu venci. — На Ивандан собирают иваньские травы и плетут венки.',
      },
      {
        sr: 'Petrovske poklade',
        ru: 'Петровские поклады (дни перед Петровским постом)',
        example: 'Petrovske poklade su dani pre Petrovskog posta. — Петровские поклады — дни перед Петровским постом.',
      },
      {
        sr: 'berba',
        ru: 'сбор урожая',
        example: 'Preobraženje najavljuje berbu grožđa. — Преображение предвещает сбор винограда.',
      },
      {
        sr: 'grožđe',
        ru: 'виноград',
        example: 'Na Preobraženje se osveštava grožđe. — На Преображение освящают виноград.',
      },
      {
        sr: 'hodočašće',
        ru: 'паломничество',
        example: 'Na Veliku Gospojinu mnogi idu na hodočašće. — На Велику Госпојину многие отправляются в паломничество.',
      },
      {
        sr: 'manastir',
        ru: 'монастырь',
        example: 'Hodočasnici posećuju manastire na Veliku Gospojinu. — Паломники посещают монастыри на Велику Госпојину.',
      },
      {
        sr: 'zavetina',
        ru: 'заветина (праздник села в честь святого покровителя)',
        example: 'Zavetina je praznik celog sela. — Заветина — праздник всего села.',
      },
      {
        sr: 'verski praznik',
        ru: 'религиозный праздник',
        example: 'Ivanjdan, Petrovdan i Ilindan su verski praznici. — Ивандан, Петровдан и Илиндан — религиозные праздники.',
      },
      {
        sr: 'Sveti Jovan',
        ru: 'Святой Иоанн',
        example: 'Ivanjdan je posvećen Svetom Jovanu. — Ивандан посвящён Святому Иоанну.',
      },
      {
        sr: 'Sveti Ilija',
        ru: 'Святой Илия',
        example: 'Sveti Ilija je zaštitnik mnogih porodica. — Святой Илия — покровитель многих семей.',
      },
      {
        sr: 'Petar i Pavle',
        ru: 'Пётр и Павел',
        example: 'Petrovdan je dan Svetih Petra i Pavla. — Петровдан — день Святых Петра и Павла.',
      },
      {
        sr: 'Petrovski post',
        ru: 'Петров пост',
        example: 'Petrovski post počinje posle Petrovskih poklada. — Петровский пост начинается после Петровских поклада.',
      },
      {
        sr: 'slavski kolač',
        ru: 'славский колач',
        example: 'Za slavu se mesi slavski kolač. — На славу замешивают славский колач.',
      },
      {
        sr: 'žito',
        ru: 'жито (поминальная варёная пшеница с мёдом)',
        example: 'Na slavu se služi žito sa orasima. — На славе подают жито с орехами.',
      },
      {
        sr: 'crkveni kalendar',
        ru: 'церковный календарь',
        example: 'Letnji praznici se računaju po crkvenom kalendaru. — Летние праздники рассчитываются по церковному календарю.',
      },
      {
        sr: 'vinograd',
        ru: 'виноградник',
        example: 'U avgustu se u vinogradu priprema berba. — В августе в винограднике готовятся к сбору урожая.',
      },
      {
        sr: 'vinova loza',
        ru: 'виноградная лоза',
        example: 'Grožđe raste na vinovoj lozi. — Виноград растёт на виноградной лозе.',
      },
      {
        sr: 'vino',
        ru: 'вино',
        example: 'Od novog grožđa pravi se mlado vino. — Из нового винограда делают молодое вино.',
      },
      {
        sr: 'sok',
        ru: 'сок',
        example: 'Od grožđa se pravi i sok. — Из винограда делают и сок.',
      },
      {
        sr: 'žetva',
        ru: 'жатва, уборка урожая',
        example: 'U julu je vreme žetve pšenice. — В июле время жатвы пшеницы.',
      },
      {
        sr: 'pšenica',
        ru: 'пшеница',
        example: 'Pšenica se žanje u letnjim mesecima. — Пшеницу жнут в летние месяцы.',
      },
      {
        sr: 'toplota',
        ru: 'тепло, жара',
        example: 'Leti vlada velika toplota. — Летом стоит сильная жара.',
      },
      {
        sr: 'hodočasnik',
        ru: 'паломник',
        example: 'Hodočasnici posećuju manastir na praznik. — Паломники посещают монастырь на праздник.',
      },
      {
        sr: 'seoska slava',
        ru: 'сельская слава',
        example: 'Seoska slava okuplja sve meštane. — Сельская слава собирает всех жителей.',
      },
      {
        sr: 'meštanin',
        ru: 'житель (села, города)',
        example: 'Meštani sela spremaju gozbu za zavetinu. — Жители села готовят пир на заветину.',
      },
      {
        sr: 'gozba',
        ru: 'пир, угощение',
        example: 'Na zavetini se priređuje velika gozba. — На заветину устраивают большой пир.',
      },
      {
        sr: 'pesma',
        ru: 'песня',
        example: 'Na slavi se pevaju stare pesme. — На славе поют старые песни.',
      },
      {
        sr: 'kolo',
        ru: 'коло (народный танец)',
        example: 'Posle trpeze se igra kolo. — После трапезы танцуют коло.',
      },
      {
        sr: 'običaj',
        ru: 'обычай',
        example: 'Paljenje vatri je stari običaj. — Разжигание костров — старый обычай.',
      },
      {
        sr: 'liturgija',
        ru: 'литургия',
        example: 'Na praznik se služi liturgija u crkvi. — На праздник служат литургию в церкви.',
      },
      {
        sr: 'sveštenik',
        ru: 'священник',
        example: 'Sveštenik osveštava grožđe. — Священник освящает виноград.',
      },
    ],
    phrases: [
      { sr: 'Koji se letnji praznici slave u Srbiji?', ru: 'Какие летние праздники отмечают в Сербии?' },
      { sr: 'Ivanjdan se slavi 7. jula.', ru: 'Ивандан отмечают 7 июля.' },
      { sr: 'Petrovdan se slavi 12. jula.', ru: 'Петровдан отмечают 12 июля.' },
      { sr: 'Ilindan je 2. avgusta.', ru: 'Илиндан — 2 августа.' },
      { sr: 'Preobraženje se slavi 19. avgusta.', ru: 'Преображение отмечают 19 августа.' },
      { sr: 'Velika Gospojina je 28. avgusta.', ru: 'Велика Госпојина — 28 августа.' },
      { sr: 'Na Ivanjdan se pale ivanjske vatre.', ru: 'На Ивандан зажигают иваньские костры.' },
      { sr: 'Na Preobraženje se osveštava grožđe.', ru: 'На Преображение освящают виноград.' },
      { sr: 'Na Veliku Gospojinu idu na hodočašće.', ru: 'На Велику Госпојину отправляются в паломничество.' },
      { sr: 'Zavetina je praznik celog sela.', ru: 'Заветина — праздник всего села.' },
      { sr: 'Petrovske poklade su dani pre Petrovskog posta.', ru: 'Петровские поклады — дни перед Петровским постом.' },
      { sr: 'Letnje slave se slave uz goste i pesmu.', ru: 'Летние славы отмечают с гостями и песнями.' },
      { sr: 'Posle Ilindana leto se polako završava.', ru: 'После Илиндана лето постепенно заканчивается.' },
    ],
    cultureNotes: [
      {
        sr: 'Letnje slave i praznici raspoređeni su od jula do avgusta po julijanskom kalendaru: Ivanjdan (7. jula), Petrovdan (12. jula), Ilindan (2. avgusta), Preobraženje (19. avgusta) i Velika Gospojina (28. avgusta).',
        ru: 'Летние славы и праздники расположены с июля по август по юлианскому календарю: Ивандан (7 июля), Петровдан (12 июля), Илиндан (2 августа), Преображение (19 августа) и Велика Госпојина (28 августа).',
      },
      {
        sr: 'Na Ivanjdan se pale ivanjske vatre, devojke beru ivanjske travke i pletu vence, a veruje se da ove travke donose zdravlje i sreću.',
        ru: 'На Ивандан зажигают иваньские костры, девушки собирают иваньские травы и плетут венки, а считается, что эти травы приносят здоровье и счастье.',
      },
      {
        sr: 'Petrovske poklade su poslednji veseli dani pred Petrovski post. Na Petrovdan se porodice okupljaju za slavskom trpezom.',
        ru: 'Петровские поклады — последние весёлые дни перед Петровским постом. На Петровдан семьи собираются за славским столом.',
      },
      {
        sr: 'Ilindan je dan Svetog Ilije i česta slava u istočnoj i centralnoj Srbiji. Smatra se da na Ilindan počinje da se menja vreme i da leto polako prolazi.',
        ru: 'Илиндан — день Святого Илии и частая слава в восточной и центральной Сербии. Считается, что на Илиндан начинает меняться погода и лето постепенно проходит.',
      },
      {
        sr: 'Na Preobraženje se u crkvama osveštava grožđe; veruje se da od tog dana može da se jede novo grožđe, a najavljuje se i berba.',
        ru: 'На Преображение в церквях освящают виноград; считается, что с этого дня можно есть новый виноград, а также предвещается сбор урожая.',
      },
      {
        sr: 'Velika Gospojina je dan Uspenja Presvete Bogorodice, kada vernici idu na hodočašća u manastire, a mnoge porodice imaju slavu.',
        ru: 'Велика Госпојина — день Успения Пресвятой Богородицы, когда верующие отправляются в паломничества по монастырям, а многие семьи празднуют славу.',
      },
      {
        sr: 'Zavetina je seoski praznik posvećen svecu zaštitniku sela; tada se selo okuplja na liturgiji, slavskoj trpezi i veselju.',
        ru: 'Заветина — сельский праздник, посвящённый святому покровителю села; тогда село собирается на литургии, славском столе и веселье.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-07', titleRu: 'Родительный падеж (генитив)' },
      { id: 'elementary-24', titleRu: 'Числительные и существительные' },
    ],
    practiceSize: 12,
  },
  {
    id: 'svadba',
    titleRu: 'Свадьба и семейные обычаи',
    titleSr: 'Svadba i porodični običaji',
    icon: 'wedding',
    cefr: 'B1',
    descriptionRu: 'Свадьба по-сербски: сватовство, яблоко, кум, выкуп невесты, венчание, подарки и поздравления.',
    vocabThemeIds: [
      'core-6-семья-и-люди',
      'core-26-культура-и-религия',
      'core-23-разговорные-фразы',
      'core-16-чувства-характер-и-общение',
    ],
    wordLimit: 30,
    extraWords: [
      {
        sr: 'svadba',
        ru: 'свадьба',
        example: 'Svadba je jedan od najvažnijih porodičnih događaja. — Свадьба — одно из важнейших семейных событий.',
      },
      {
        sr: 'prosidba',
        ru: 'сватовство',
        example: 'Prosidba je prvi korak ka svadbi. — Сватовство — первый шаг к свадьбе.',
      },
      {
        sr: 'prosci',
        ru: 'сваты',
        example: 'Prosci dolaze u kuću da zaprose devojku. — Сваты приходят в дом посватать девушку.',
      },
      {
        sr: 'jabuka',
        ru: 'яблоко (символ сватовства)',
        example: 'Ići na jabuku znači zaprositi devojku. — «Пойти на яблоко» значит посватать девушку.',
      },
      {
        sr: 'veridba',
        ru: 'помолвка',
        example: 'Na veridbi se razmenjuju prstenovi. — На помолвке обмениваются кольцами.',
      },
      {
        sr: 'verenica',
        ru: 'невеста (помолвленная)',
        example: 'Verenica dobija prsten na veridbi. — Невеста получает кольцо на помолвке.',
      },
      {
        sr: 'mlada',
        ru: 'невеста',
        example: 'Mlada nosi belu venčanicu. — Невеста в белом свадебном платье.',
      },
      {
        sr: 'mladoženja',
        ru: 'жених',
        example: 'Mladoženja čeka mladu pred crkvom. — Жених ждёт невесту перед церковью.',
      },
      {
        sr: 'kum',
        ru: 'кум (крёстный, свидетель на свадьбе)',
        example: 'Kum je najvažniji gost na svadbi. — Кум — самый важный гость на свадьбе.',
      },
      {
        sr: 'dever',
        ru: 'деверь (брат жениха)',
        example: 'Dever je uz mladoženju na venčanju. — Деверь рядом с женихом на венчании.',
      },
      {
        sr: 'otkup mlade',
        ru: 'выкуп невесты',
        example: 'Otkup mlade je veseli deo svadbe. — Выкуп невесты — весёлая часть свадьбы.',
      },
      {
        sr: 'venčanje',
        ru: 'венчание',
        example: 'Venčanje se obavlja u crkvi. — Венчание проходит в церкви.',
      },
      {
        sr: 'svatovi',
        ru: 'сваты, свадебные гости',
        example: 'Svatovi su gosti koji dolaze po mladu. — Сваты — гости, которые приезжают за невестой.',
      },
      {
        sr: 'venčanica',
        ru: 'свадебное платье',
        example: 'Venčanica je duga i bela. — Свадебное платье длинное и белое.',
      },
      {
        sr: 'svadbeni poklon',
        ru: 'свадебный подарок',
        example: 'Gosti donose svadbeni poklon. — Гости приносят свадебный подарок.',
      },
      {
        sr: 'kolo',
        ru: 'коло (народный танец)',
        example: 'Na svadbi se igra kolo. — На свадьбе танцуют коло.',
      },
      {
        sr: 'živeli',
        ru: 'будьте здоровы (тост)',
        example: 'Na svadbi se nazdravlja i kaže: Živeli! — На свадьбе провозглашают тост и говорят: «Будьте здоровы!»',
      },
      {
        sr: 'verenik',
        ru: 'жених (помолвленный)',
        example: 'Verenik stavlja prsten na ruku verenice. — Жених надевает кольцо на руку невесты.',
      },
      {
        sr: 'prsten',
        ru: 'кольцо',
        example: 'Na veridbi se daruje prsten. — На помолвке дарят кольцо.',
      },
      {
        sr: 'burma',
        ru: 'обручальное кольцо',
        example: 'Mladenci nose burmu kao znak braka. — Молодожёны носят обручальное кольцо как знак брака.',
      },
      {
        sr: 'kuma',
        ru: 'крёстная (свидетельница на свадьбе)',
        example: 'Kuma pomaže mladi da se spremi za venčanje. — Крёстная помогает невесте подготовиться к венчанию.',
      },
      {
        sr: 'rodbina',
        ru: 'родня',
        example: 'Na svadbu dolazi celokupna rodbina. — На свадьбу приходит вся родня.',
      },
      {
        sr: 'prijatelji',
        ru: 'друзья',
        example: 'Na svadbu se pozivaju i prijatelji. — На свадьбу приглашают и друзей.',
      },
      {
        sr: 'komšije',
        ru: 'соседи',
        example: 'Komšije su česti gosti na svadbi. — Соседи — частые гости на свадьбе.',
      },
      {
        sr: 'pozivnica',
        ru: 'приглашение',
        example: 'Gosti dobijaju pisanu pozivnicu. — Гости получают письменное приглашение.',
      },
      {
        sr: 'zvanica',
        ru: 'приглашённый гость',
        example: 'Svaka zvanica donosi poklon. — Каждый приглашённый приносит подарок.',
      },
      {
        sr: 'svadbeni ručak',
        ru: 'свадебный обед',
        example: 'Posle venčanja sledi svadbeni ručak. — После венчания следует свадебный обед.',
      },
      {
        sr: 'svadbena torta',
        ru: 'свадебный торт',
        example: 'Mladenci seku svadbenu tortu. — Молодожёны разрезают свадебный торт.',
      },
      {
        sr: 'muzika',
        ru: 'музыка',
        example: 'Na svadbi svira vesela muzika. — На свадьбе играет весёлая музыка.',
      },
      {
        sr: 'orkestar',
        ru: 'оркестр',
        example: 'Na svadbi svira orkestar sa trubama. — На свадьбе играет оркестр с трубами.',
      },
      {
        sr: 'truba',
        ru: 'труба',
        example: 'Zvuk trube najavljuje dolazak svatova. — Звук трубы возвещает приезд сватов.',
      },
      {
        sr: 'svadbena zastava',
        ru: 'свадебное знамя',
        example: 'Na čelu svatova se nosi svadbena zastava. — Во главе сватов несут свадебное знамя.',
      },
      {
        sr: 'brak',
        ru: 'брак',
        example: 'Venčanje označava početak braka. — Венчание знаменует начало брака.',
      },
      {
        sr: 'mladenci',
        ru: 'молодожёны',
        example: 'Mladenci primaju čestitke gostiju. — Молодожёны принимают поздравления гостей.',
      },
      {
        sr: 'čestitka',
        ru: 'поздравление',
        example: 'Mladenci dobijaju mnoge čestitke. — Молодожёны получают много поздравлений.',
      },
      {
        sr: 'sreća',
        ru: 'счастье',
        example: 'Gosti žele mladencima puno sreće. — Гости желают молодожёнам много счастья.',
      },
      {
        sr: 'ljubav',
        ru: 'любовь',
        example: 'Svadba je praznik ljubavi. — Свадьба — праздник любви.',
      },
      {
        sr: 'porodica',
        ru: 'семья',
        example: 'Svadba spaja dve porodice. — Свадьба соединяет две семьи.',
      },
      {
        sr: 'miraz',
        ru: 'приданое',
        example: 'Nekada je mlada nosila miraz u novi dom. — Раньше невеста приносила приданое в новый дом.',
      },
      {
        sr: 'sveštenik',
        ru: 'священник',
        example: 'Sveštenik obavlja venčanje u crkvi. — Священник совершает венчание в церкви.',
      },
      {
        sr: 'rakija',
        ru: 'ракия',
        example: 'Za svadbu se često sprema domaća rakija. — На свадьбу часто готовят домашнюю ракию.',
      },
      {
        sr: 'svadbeni običaj',
        ru: 'свадебный обычай',
        example: 'Otkup mlade je stari svadbeni običaj. — Выкуп невесты — старый свадебный обычай.',
      },
    ],
    phrases: [
      { sr: 'Čestitam vam svadbu!', ru: 'Поздравляю вас со свадьбой!' },
      { sr: 'Srećna svadba!', ru: 'Счастливой свадьбы!' },
      { sr: 'Kada se igra svadba?', ru: 'Когда свадьба?' },
      { sr: 'Prosci su došli u kuću na jabuku.', ru: 'Сваты пришли в дом на сватовство.' },
      { sr: 'Veridba je pre svadbe.', ru: 'Помолвка — перед свадьбой.' },
      { sr: 'Mladoženja čeka mladu pred crkvom.', ru: 'Жених ждёт невесту перед церковью.' },
      { sr: 'Kum je najvažniji gost na svadbi.', ru: 'Кум — самый важный гость на свадьбе.' },
      { sr: 'Svatovi donose svadbeni poklon.', ru: 'Гости приносят свадебный подарок.' },
      { sr: 'Na svadbi se igra kolo i peva.', ru: 'На свадьбе танцуют коло и поют.' },
      { sr: 'Venčanje se obavlja u crkvi.', ru: 'Венчание проходит в церкви.' },
      { sr: 'Otkup mlade je veseli običaj.', ru: 'Выкуп невесты — весёлый обычай.' },
      { sr: 'Za svadbu se zove rodbina i kumovi.', ru: 'На свадьбу приглашают родню и крёстных.' },
      { sr: 'Mlada nosi belu venčanicu.', ru: 'Невеста в белом свадебном платье.' },
    ],
    cultureNotes: [
      {
        sr: 'Prosidba je prvi korak ka svadbi: prosci dolaze u kuću mlade, a u nekim krajevima se prosidba naziva i „jabuka” jer je jabuka znak dogovora.',
        ru: 'Сватовство — первый шаг к свадьбе: сваты приходят в дом невесты, а в некоторых краях сватовство называют и «яблоко», потому что яблоко — знак согласия.',
      },
      {
        sr: 'Veridba i prosidba prethode svadbi, a na veridbi verenici razmenjuju prstenove.',
        ru: 'Помолвка и сватовство предшествуют свадьбе, а на помолвке жених и невеста обмениваются кольцами.',
      },
      {
        sr: 'Kum je jedan od najvažnijih gostiju: on čuva mladence, a od njega se očekuje da bude uzor i zaštitnik nove porodice.',
        ru: 'Кум — один из самых важных гостей: он оберегает молодожёнов, и от него ожидают, что он будет примером и защитником новой семьи.',
      },
      {
        sr: 'Mlada nosi belu venčanicu, a mladoženja je čeka pred crkvom. U nekim krajevima dever i svatovi priređuju veselu igru „otkup mlade”.',
        ru: 'Невеста в белом свадебном платье, а жених ждёт её перед церковью. В некоторых краях деверь и сваты устраивают весёлую игру «выкуп невесты».',
      },
      {
        sr: 'Venčanje se obavlja u crkvi, posle čega sledi svadbeno veselje uz muziku, kolo, jelo i piće. Gosti donose svadbeni poklon, najčešće novac ili nešto za novi dom.',
        ru: 'Венчание проходит в церкви, после чего следует свадебное веселье под музыку, с коло, едой и напитками. Гости приносят свадебный подарок, чаще всего деньги или что-то для нового дома.',
      },
      {
        sr: 'Na svadbi se često nazdravlja rečima „Živeli!” i „Nazdravlje!”, a gosti mladencima čestitaju i žele srećan i dug zajednički život.',
        ru: 'На свадьбе часто провозглашают тосты словами «Живели!» и «Наздравље!», а гости поздравляют молодожёнов и желают им счастливой и долгой совместной жизни.',
      },
    ],
    trainerTopics: [
      { id: 'elementary-11', titleRu: 'Звательный падеж (вокатив)' },
      { id: 'elementary-08', titleRu: 'Дательный падеж (датив)' },
    ],
    practiceSize: 12,
  },
];
