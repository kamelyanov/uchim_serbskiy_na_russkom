// Ситуативные темы: мини-курсы «слова → фразы → грамматика → практика».
// Пакет не дублирует контент: слова берутся из тем словаря (vocab.ts),
// грамматика — из тем тренажёра (Grammar Trainer/json/topics), а здесь
// хранятся только связки и собственные фразы темы.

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
  | 'culture';

export interface TopicPhrase {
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
  phrases: TopicPhrase[];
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
    titleRu: 'Праздники и культура',
    titleSr: 'Praznici i kultura',
    icon: 'culture',
    cefr: 'B1',
    descriptionRu: 'Поздравления, традиции, праздники и разговор о культуре.',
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
];
