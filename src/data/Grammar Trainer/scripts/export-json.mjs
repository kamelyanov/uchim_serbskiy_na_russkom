import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('Grammar Trainer');
const OUT = path.join(ROOT, 'json');

const LEVELS = [
  { dir: 'Beginner', id: 'beginner', title: 'Beginner', cefr: 'A1' },
  { dir: 'Elementary', id: 'elementary', title: 'Elementary', cefr: 'A2' },
  { dir: 'Pre-Intermediate', id: 'pre-intermediate', title: 'Pre-Intermediate', cefr: 'B1' },
  { dir: 'Intermediate', id: 'intermediate', title: 'Intermediate', cefr: 'B1+' },
  { dir: 'Upper-Intermediate', id: 'upper-intermediate', title: 'Upper-Intermediate', cefr: 'B2' },
  { dir: 'Advanced', id: 'advanced', title: 'Advanced', cefr: 'C1' },
];

const CATEGORIES = {
  Tenses: { id: 'tenses', titleEn: 'Tenses', titleRu: 'Времена' },
  'Tenses & Aspect': { id: 'tenses-aspect', titleEn: 'Tenses & Aspect', titleRu: 'Времена и вид' },
  Cases: { id: 'cases', titleEn: 'Nouns & Cases', titleRu: 'Имена и падежи' },
  Adjectives: { id: 'adjectives-adverbs', titleEn: 'Adjectives/Adverbs', titleRu: 'Прилагательные и наречия' },
  Adverbs: { id: 'adjectives-adverbs', titleEn: 'Adjectives/Adverbs', titleRu: 'Прилагательные и наречия' },
  'Adjectives/Adverbs': { id: 'adjectives-adverbs', titleEn: 'Adjectives/Adverbs', titleRu: 'Прилагательные и наречия' },
  Pronouns: { id: 'pronouns', titleEn: 'Pronouns', titleRu: 'Местоимения' },
  Questions: { id: 'questions', titleEn: 'Questions', titleRu: 'Вопросы' },
  Sentences: { id: 'sentences', titleEn: 'Sentences', titleRu: 'Предложения' },
  Syntax: { id: 'syntax', titleEn: 'Syntax', titleRu: 'Синтаксис' },
  'Word order': { id: 'word-order', titleEn: 'Word order', titleRu: 'Порядок слов' },
  'Word formation': { id: 'word-formation', titleEn: 'Word formation', titleRu: 'Словообразование' },
  Style: { id: 'style', titleEn: 'Style', titleRu: 'Стиль' },
  Lexis: { id: 'lexis', titleEn: 'Lexis', titleRu: 'Лексика' },
  Discourse: { id: 'discourse', titleEn: 'Discourse', titleRu: 'Дискурс' },
  Grammar: { id: 'grammar', titleEn: 'Grammar', titleRu: 'Грамматика' },
  Varieties: { id: 'varieties', titleEn: 'Varieties', titleRu: 'Варианты языка' },
  Practice: { id: 'practice', titleEn: 'Practice', titleRu: 'Практика' },
  Verbs: { id: 'verbs', titleEn: 'Verbs', titleRu: 'Глаголы' },
  Modals: { id: 'modals', titleEn: 'Modals', titleRu: 'Модальные глаголы' },
  Nouns: { id: 'nouns', titleEn: 'Nouns', titleRu: 'Имена' },
  Prepositions: { id: 'prepositions', titleEn: 'Prepositions', titleRu: 'Предлоги' },
  Numbers: { id: 'numbers', titleEn: 'Numbers', titleRu: 'Числительные' },
};

const TITLE_RU = {
  'Prezent glagola biti': 'Настоящее время: глагол biti',
  'Prezent pravilnih glagola': 'Настоящее время: правильные глаголы',
  'Perfekat (prošlo vreme)': 'Прошедшее время (перфекат)',
  'Futur I': 'Будущее время (футур I)',
  'Pridevi: rod i broj': 'Прилагательные: род и число',
  'Prilozi za učestalost': 'Наречия частотности',
  'Lične zamenice': 'Личные местоимения',
  'Prisvojne zamenice': 'Притяжательные местоимения',
  'Red reči u pitanju': 'Порядок слов в вопросе',
  'Ima / nema': 'Конструкция ima / nema (есть / нет)',
  'Glagol imati': 'Глагол imati (иметь)',
  'Povratni glagoli (se)': 'Возвратные глаголы (se)',
  'Moći / ne moći': 'Moći / ne moći (мочь / не мочь)',
  'Rod imenica': 'Род существительных',
  'Jednina i množina': 'Единственное и множественное число',

  'Perfekat: negacija i pitanja': 'Перфекат: отрицание и вопросы',
  'Futur I: negacija i pitanja': 'Футур I: отрицание и вопросы',
  'Imperativ': 'Императив',
  'Kondicional I': 'Условное наклонение (кондиционал I)',
  'Nominativ': 'Именительный падеж (номинатив)',
  'Akuzativ': 'Винительный падеж (аккузатив)',
  'Genitiv': 'Родительный падеж (генитив)',
  'Dativ': 'Дательный падеж (датив)',
  'Lokativ': 'Предложный падеж (локатив)',
  'Instrumental': 'Творительный падеж (инструментал)',
  'Vokativ': 'Звательный падеж (вокатив)',
  'Množina: svi padeži': 'Множественное число: все падежи',
  'Komparativ': 'Сравнительная степень',
  'Superlativ': 'Превосходная степень',
  'Prilozi mesta i vremena': 'Наречия места и времени',
  'Pokazne zamenice': 'Указательные местоимения',
  'Upitne i odnosne zamenice': 'Вопросительные и относительные местоимения',
  'Neodređene zamenice': 'Неопределённые местоимения',
  'Glagolski vid: parovi': 'Вид глагола: пары',
  'Glagoli kretanja (ići, doći)': 'Глаголы движения (ići, doći)',
  'Morati / trebati': 'Morati / trebati (должен / нужно)',
  'Predlozi + genitiv': 'Предлоги с родительным падежом',
  'Predlozi + akuzativ/lokativ': 'Предлоги с винительным/предложным падежом',
  'Brojevi i imenice': 'Числительные и существительные',

  'Vid: prefiksi': 'Вид глагола: приставки',
  'Vid u vremenima': 'Вид глагола во временах',
  'Aorist': 'Аорист',
  'Imperfekat': 'Имперфект',
  'Pluskvamperfekat': 'Плюсквамперфект',
  'Futur II': 'Будущее II (футур II)',
  'Kondicional: realno/irrealno': 'Кондиционал: реальное и нереальное условие',
  'Pasiv': 'Пассив',
  'Odnosne rečenice (koji)': 'Относительные придаточные (koji)',
  'Neupravni govor': 'Косвенная речь',
  'Vremenske rečenice': 'Придаточные времени',
  'Uzročne i namerne rečenice': 'Придаточные причины и цели',
  'Pogodbene rečenice': 'Условные придаточные',
  'Enklitike: red reči': 'Энклитики: порядок слов',
  'Kratke zamenice': 'Краткие формы местоимений',
  'Red reči: fokus': 'Порядок слов: фокус',
  'Bezlične rečenice': 'Безличные предложения',
  'Neodređene zamenice (bilo ko, ništa)': 'Неопределённые местоимения (bilo ko, ništa)',
  'Kvantifikatori': 'Квантификаторы',
  'Povratna zamenica (sebe/svoj)': 'Возвратное местоимение (sebe/svoj)',
  'Komparativ priloga': 'Сравнительная степень наречий',
  'Pridevi: određeni/neodređeni vid': 'Прилагательные: определённая/неопределённая форма',
  'Prefiksi': 'Приставки',
  'Sufiksi': 'Суффиксы',
  'Trebalo bi / mogao bi': 'Trebalo bi / mogao bi (следует / мог бы)',
  'Verovatnoća (možda, sigurno)': 'Вероятность (možda, sigurno)',

  'Složene rečenice: tipovi': 'Сложные предложения: типы',
  'Participi (radni/trpni)': 'Причастия (действительные/страдательные)',
  'Glagolske imenice': 'Отглагольные существительные',
  'Elipsa': 'Эллипсис',
  'Inverzija': 'Инверсия',
  'Red reči u složenoj rečenici': 'Порядок слов в сложном предложении',
  'Diskursni markeri': 'Дискурсные маркеры',
  'Distanciranje': 'Дистанцирование',
  'Emfaza': 'Эмфаза',
  'Registar': 'Регистр',
  'Vid: nijanse': 'Вид: нюансы',
  'Aorist i imperfekat u tekstu': 'Аорист и имперфект в тексте',
  'Pasiv: izbor konstrukcije': 'Пассив: выбор конструкции',
  'Kondicional II': 'Сослагательное наклонение II (кондиционал II)',
  'Složenice': 'Сложные слова',
  'Frazeologizmi sa predlozima': 'Фразеологизмы с предлогами',
  'Predlozi u idiomima': 'Предлоги в идиомах',
  'Modalnost: spekulacija': 'Модальность: предположение',
  'Dedukcija': 'Дедукция',

  'Stilistika reda reči': 'Стилистика порядка слов',
  'Ekavica i ijekavica': 'Экавица и иекавица',
  'Pravopis: č i ć': 'Правописание: č и ć',
  'Interpunkcija': 'Пунктуация',
  'Razgovorne redukcije': 'Разговорные сокращения',
  'Idiomi': 'Идиомы',
  'Kolokacije': 'Коллокации',
  'Frazeologizmi': 'Фразеологизмы',
  'Sinonimija': 'Синонимия',
  'Akademski stil': 'Академический стиль',
  'Poslovni stil': 'Деловой стиль',
  'Novinarski stil': 'Новостной стиль',
  'Nominalizacija': 'Номинализация',
  'Složeni glagolski oblici': 'Сложные глагольные формы',
  'Složene enklitike': 'Сложные энклитики',

  'Aorist i imperfekat u književnosti': 'Аорист и имперфект в литературе',
  'Višestruke zavisne rečenice': 'Сложные предложения с несколькими придаточными',
  'Složeni glagolski oblici: pasiv i kondicional II': 'Сложные глагольные формы: пассив и кондиционал II',
  'Stilsko variranje reda reči': 'Стилистическое варьирование порядка слов',
  'Norma i jezičke nedoumice': 'Норма и языковые сомнения',
  'Formalno pismo i dokumenti': 'Официальное письмо и документы',
  'Idiomatska frazeologija': 'Идиоматическая фразеология',
  'Lažni prijatelji i kalkovi': 'Ложные друзья и кальки',
  'Rusko-srpske prevodne razlike': 'Русско-сербские переводческие различия',
  'Dijalekti (štokavski/kajkavski/čakavski)': 'Диалекты (штокавский/кайкавский/чакавский)',
  'Istorija jezika i pisma': 'История языка и письменности',
  'Složeni miks: završni test C1': 'Сложный микс: итоговый тест C1',
};

const warnings = [];

function parseList(value) {
  const clean = value.replace(/\*\*/g, '').trim();
  return clean.split(/\s*\/\s*|\s*,\s*/).map((s) => s.trim()).filter(Boolean);
}

function parseOptions(str) {
  const options = [];
  const re = /(?:^|\s)([a-z])\)\s*([\s\S]*?)(?=\s+[a-z]\)\s|$)/g;
  let m;
  while ((m = re.exec(str)) !== null) {
    const text = m[2].trim().replace(/\s+/g, ' ');
    if (text) options.push(text);
  }
  return options;
}

function splitAlternatives(answer) {
  const parts = answer.split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean);
  return parts.length > 1 ? parts : [answer.trim()];
}

function detectType(instruction, hasOptions) {
  if (hasOptions) return 'choice';
  if (/Prevedite/i.test(instruction)) return 'translate';
  if (/Poređajte reči/i.test(instruction)) return 'order';
  if (/Povežite/i.test(instruction)) return 'match';
  if (/Razvrstajte imenice/i.test(instruction)) return 'sort';
  if (/Nađite i ispravite/i.test(instruction)) return 'correct';
  if (/Pronađite subjekat|Pronađite uljeza/i.test(instruction)) return 'short';
  if (/Napišite odrične|Napišite pitanja|Stavite rečenic|Promenite|Sastavite|Zamenite|Obratite se|Pretvorite|Napravite/i.test(instruction)) return 'transform';
  return 'fill';
}

function parseKeys(lines, keysIndex) {
  const blocks = {};
  let current = null;
  for (const line of lines.slice(keysIndex + 1)) {
    const h = line.match(/^## Упражнение (\d+)\s*$/);
    if (h) {
      current = Number(h[1]);
      blocks[current] = [];
      continue;
    }
    if (!current) continue;
    const t = line.match(/^\d+\.\s+(.*)$/);
    if (t) blocks[current].push(t[1].trim());
    else if (line.startsWith('- **')) blocks[current].push(line);
  }
  return blocks;
}

function parseTopic(file, level) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');

  const header = lines[0].replace(/^#\s*/, '').trim();
  const parts = header.split(/\s*·\s*/);
  const cefr = parts[0];
  const catRaw = parts[1];
  const titleSr = parts.slice(2).join(' · ');
  const cat = CATEGORIES[catRaw] || { id: catRaw.toLowerCase(), titleEn: catRaw, titleRu: catRaw };

  const boldLine = lines.find((l) => /^\*\*[^*].*\*\*$/.test(l.trim()));
  const titleEn = boldLine ? boldLine.trim().replace(/^\*\*|\*\*$/g, '').trim() : titleSr;

  const ruleStart = lines.findIndex((l) => /^Правило:/.test(l));
  const ruleEnd = lines.findIndex((l, i) => i > ruleStart && (l.trim() === '---' || /^## Упражнение/.test(l)));
  let rule = { summaryRu: '', examples: [] };
  if (ruleStart !== -1) {
    const ruleLines = lines.slice(ruleStart, ruleEnd === -1 ? undefined : ruleEnd);
    const summary = ruleLines.join('\n').replace(/^Правило:\s*/, '').trim();
    rule.summaryRu = summary;
    const exRe = /(?<!\*)\*([^*\n]+)\*(?!\*)/g;
    let m;
    const seen = new Set();
    while ((m = exRe.exec(summary)) !== null) {
      const sr = m[1].trim();
      if (sr && !seen.has(sr)) {
        seen.add(sr);
        rule.examples.push({ sr, ru: '' });
      }
    }
  }

  const keysIndex = lines.findIndex((l) => /^# Ключи/.test(l));
  const firstEx = lines.findIndex((l) => /^## Упражнение \d+\./.test(l));
  const bodyEnd = keysIndex === -1 ? lines.length : keysIndex;
  const keys = parseKeys(lines, keysIndex === -1 ? lines.length : keysIndex);

  const exercises = [];
  const starts = [];
  for (let i = firstEx; i < bodyEnd; i++) {
    const m = lines[i].match(/^## Упражнение (\d+)\.\s*(.+)$/);
    if (m) starts.push({ index: i, num: Number(m[1]), typeTitle: m[2].trim() });
  }

  for (let s = 0; s < starts.length; s++) {
    const { index, num, typeTitle } = starts[s];
    const end = s + 1 < starts.length ? starts[s + 1].index : bodyEnd;
    const block = lines.slice(index + 1, end);

    const instructionLine = block.find((l) => /^\*[^*].*\*$/.test(l.trim()));
    const instruction = instructionLine ? instructionLine.trim().replace(/^\*|\*$/g, '').trim() : typeTitle;
    const textBlock = block.filter((l) => /^>/.test(l)).map((l) => l.replace(/^>\s?/, '')).join(' ').trim();
    const taskLines = block.map((l) => l.match(/^(\d+)\.\s+(.*)$/)).filter(Boolean);
    const listLine = block.find((l) => /^(Варианты|Слова)([^:]*):/.test(l));
    const listValues = listLine ? parseList(listLine.replace(/^(Варианты|Слова)([^:]*):\s*/, '')) : [];

    let tasks = [];
    const typeHint = `${typeTitle} ${instruction}`;
    let exerciseType = detectType(typeHint, false);
    // Text-gap exercise: blockquote with (1).. and no numbered tasks.
    if (taskLines.length === 0 && textBlock && /\(1\)/.test(textBlock)) {
      const nums = [...textBlock.matchAll(/\((\d+)\)/g)].map((m) => Number(m[1]));
      const options = listValues.length > 1 ? listValues : undefined;
      tasks = nums.map((n) => {
        const answer = keys[num]?.[n - 1];
        if (!answer) warnings.push(`${path.basename(file)} ex${num} (${n}): нет ответа`);
        const alternatives = answer ? splitAlternatives(answer) : [];
        return { id: `t${n}`, text: `(${n})`, ...(options ? { options } : {}), answer: alternatives[0] ?? '', ...(alternatives.length > 1 ? { alternatives } : {}) };
      });
      exerciseType = options ? 'choice' : 'fill';
      exercises.push({
        id: `ex${num}`,
        type: exerciseType,
        titleEn: typeTitle,
        instructionRu: instruction,
        ...(textBlock ? { text: textBlock } : {}),
        tasks,
      });
      continue;
    }

    // Sort exercise (legacy format).
    if (/Sort the nouns|Razvrstajte imenice/i.test(typeHint)) {
      const cols = keys[num] || [];
      tasks = cols.map((line, idx) => {
        const m = line.match(/^-\s*\*\*(.+?):\*\*\s*(.+)$/);
        if (!m) return null;
        return { id: `t${idx + 1}`, text: m[1], answer: m[2].split(/\s*,\s*/) };
      }).filter(Boolean);
      exercises.push({ id: `ex${num}`, type: 'sort', titleEn: typeTitle, instructionRu: instruction, columns: tasks.map((t) => t.text), tasks });
      continue;
    }

    for (const tm of taskLines) {
      const n = Number(tm[1]);
      let text = tm[2].trim();
      const answerRaw = keys[num]?.[n - 1];
      if (answerRaw === undefined) warnings.push(`${path.basename(file)} ex${num} t${n}: нет ответа`);
      const alternatives = answerRaw ? splitAlternatives(answerRaw) : [];

      const optSplit = text.match(/^(.*?)\s+—\s+(.*)$/);
      let options = null;
      if (optSplit) {
        options = parseOptions(optSplit[2]);
        if (options.length) text = optSplit[1].trim();
      }

      if (options && options.length) {
        exerciseType = 'choice';
        let answer = alternatives[0] ?? '';
        const match = options.find((o) => o === answer) || options.find((o) => o.toLowerCase() === answer.toLowerCase());
        if (!match) warnings.push(`${path.basename(file)} ex${num} t${n}: ответ «${answer}» не среди вариантов [${options.join(' | ')}]`);
        tasks.push({ id: `t${n}`, text, options, answer: match ?? answer });
      } else if (/Put the words in the correct order|Poređajte reči/i.test(typeHint)) {
        exerciseType = 'order';
        tasks.push({ id: `t${n}`, words: text.split(/\s+\/\s+/).map((w) => w.trim()), answer: alternatives[0] ?? '' });
      } else if (/Match|Povežite/i.test(typeHint)) {
        exerciseType = 'match';
        const left = text.replace(/\s*—\s*(…|\.\.\.)\s*$/, '').trim();
        tasks.push({ id: `t${n}`, text: left, options: listValues, answer: alternatives[0] ?? '' });
      } else {
        if (exerciseType === 'choice') exerciseType = 'fill';
        tasks.push({ id: `t${n}`, text, answer: alternatives[0] ?? '', ...(alternatives.length > 1 ? { alternatives } : {}) });
      }
    }

    exercises.push({ id: `ex${num}`, type: exerciseType, titleEn: typeTitle, instructionRu: instruction, tasks });
  }

  return {
    id: `${level.id}-${path.basename(file).slice(0, 2)}`,
    level: level.id,
    cefr,
    category: cat.id,
    categoryTitleEn: cat.titleEn,
    categoryTitleRu: cat.titleRu,
    titleEn,
    titleSr,
    titleRu: TITLE_RU[titleSr] || titleSr,
    rule,
    exercises,
  };
}

fs.mkdirSync(path.join(OUT, 'topics'), { recursive: true });

const manifestLevels = [];
const fullLevels = [];
for (const level of LEVELS) {
  const dir = path.join(ROOT, level.dir);
  const files = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .sort();

  const topics = files.map((f) => parseTopic(path.join(dir, f), level));

  const exerciseCount = topics.reduce((n, t) => n + t.exercises.length, 0);
  const taskCount = topics.reduce((n, t) => n + t.exercises.reduce((m, e) => m + e.tasks.length, 0), 0);

  const levelJson = {
    level: level.id,
    title: level.title,
    cefr: level.cefr,
    topicsCount: topics.length,
    exercisesCount: exerciseCount,
    tasksCount: taskCount,
    topics,
  };
  fs.writeFileSync(path.join(OUT, `${level.id}.json`), JSON.stringify(levelJson, null, 2) + '\n', 'utf8');
  fullLevels.push(levelJson);

  for (const topic of topics) {
    fs.writeFileSync(path.join(OUT, 'topics', `${topic.id}.json`), JSON.stringify(topic, null, 2) + '\n', 'utf8');
    for (const ex of topic.exercises) {
      if (ex.tasks.length < 6 || ex.tasks.length > 8) {
        warnings.push(`${topic.id} ${ex.id}: ${ex.tasks.length} заданий`);
      }
      if (ex.type === 'choice') {
        for (const t of ex.tasks) {
          if (!t.options || !t.options.includes(t.answer)) {
            warnings.push(`${topic.id} ${ex.id} ${t.id}: choice без совпадения ответа`);
          }
        }
      }
    }
  }

  manifestLevels.push({
    id: level.id,
    title: level.title,
    cefr: level.cefr,
    topics: topics.length,
    exercises: exerciseCount,
    tasks: taskCount,
    file: `${level.id}.json`,
  });
}

const manifest = {
  generatedAt: new Date().toISOString().slice(0, 10),
  schemaVersion: 1,
  levels: manifestLevels,
  categories: [...new Map(Object.values(CATEGORIES).map((c) => [c.id, c])).values()],
};
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const allLevels = {
  generatedAt: manifest.generatedAt,
  schemaVersion: manifest.schemaVersion,
  levels: fullLevels,
  categories: manifest.categories,
};
fs.writeFileSync(path.join(OUT, 'all-levels.json'), JSON.stringify(allLevels, null, 2) + '\n', 'utf8');

const allTopics = fullLevels.flatMap((level) =>
  level.topics.map((topic) => ({ ...topic, levelTitle: level.title }))
);
fs.writeFileSync(path.join(OUT, 'all-topics.json'), JSON.stringify(allTopics, null, 2) + '\n', 'utf8');

console.log(JSON.stringify(manifest.levels, null, 2));
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.log(' - ' + w);
