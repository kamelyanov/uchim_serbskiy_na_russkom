# JSON-экспорт: Beginner (A1) + Elementary (A2) + Pre-Intermediate (B1)

Готовые данные для приложения. Экспорт собран из markdown-тем скриптом
`../scripts/export-json.mjs`; повторный запуск:

```powershell
node "Grammar Trainer\scripts\export-json.mjs"
```

## Файлы

| Файл | Что внутри | Тем | Упражнений | Заданий |
|---|---|---:|---:|---:|
| `beginner.json` | весь уровень A1 | 15 | 75 | 571 |
| `elementary.json` | весь уровень A2 | 24 | 120 | 913 |
| `pre-intermediate.json` | весь уровень B1 | 26 | 130 | 988 |
| `all-levels.json` | все три уровня одним файлом | 65 | 325 | 2 472 |
| `all-topics.json` | плоский массив всех тем | 65 | 325 | 2 472 |
| `topics/*.json` | одна тема = один файл | 65 | 325 | 2 472 |
| `manifest.json` | оглавление, категории, счётчики | — | — | — |

Имена тем: `topics/beginner-01.json` … `topics/beginner-15.json`,
`topics/elementary-01.json` … `topics/elementary-24.json`,
`topics/pre-intermediate-01.json` … `topics/pre-intermediate-26.json`.

## Быстрый импорт

- Весь курс одним файлом: `all-levels.json` → `levels[]`.
- Все темы плоским списком: `all-topics.json` → `Topic[]`, у каждой темы есть `level` и `levelTitle`.
- Один уровень: `beginner.json`, `elementary.json`, `pre-intermediate.json`.
- Оглавление и счётчики: `manifest.json`.

## Схема уровня

```json
{
  "level": "elementary",
  "title": "Elementary",
  "cefr": "A2",
  "topicsCount": 24,
  "exercisesCount": 120,
  "tasksCount": 913,
  "topics": [ /* Topic[] */ ]
}
```

## Схема темы

```json
{
  "id": "elementary-06",
  "level": "elementary",
  "cefr": "A2",
  "category": "cases",
  "categoryTitleEn": "Nouns & Cases",
  "categoryTitleRu": "Имена и падежи",
  "titleEn": "Accusative",
  "titleSr": "Akuzativ",
  "titleRu": "Винительный падеж (аккузатив)",
  "rule": {
    "summaryRu": "прямой объект и направление (u/na + A)…",
    "examples": [{ "sr": "Vidim kuću.", "ru": "" }]
  },
  "exercises": [ /* Exercise[] — ровно 5 */ ]
}
```

`rule.summaryRu` — markdown-текст правила (абзацы, списки, таблицы).
`rule.examples` может быть пустым, если примеры даны внутри правила.

## Схема упражнения

```json
{
  "id": "ex1",
  "type": "choice",
  "titleEn": "Izaberite ispravnu opciju",
  "instructionRu": "Выберите правильную форму.",
  "tasks": [ /* 6–8 заданий */ ]
}
```

Типы `type`:

| type | Задание | Поля задания |
|---|---|---|
| `choice` | выбрать вариант | `text`, `options[]`, `answer` |
| `fill` | вписать форму / пропуск | `text`, `answer`, `alternatives?` |
| `transform` | преобразовать предложение | `text`, `answer`, `alternatives?` |
| `translate` | перевести на сербский | `text`, `answer`, `alternatives?` |
| `order` | собрать предложение из слов | `words[]`, `answer` |
| `match` | соединить пары | `text`, `options[]`, `answer` |
| `short` | короткий ответ | `text`, `answer`, `alternatives?` |
| `correct` | найти и исправить ошибку | `text`, `answer`, `alternatives?` |

Поле `titleEn` теперь содержит название упражнения **на сербском** (например,
`Izaberite ispravnu opciju`); имя поля сохранено для совместимости.

Общие поля задания: `id` (`t1`…`t8`), `text`, `answer`.
`alternatives` — допустимые варианты ответа (например,
`["Nisam bio u školi.", "Nisam bila u školi."]`), если ответ зависит от рода
говорящего. В `choice` правильный ответ всегда входит в `options`.

У упражнения с текстом-пропусками есть дополнительное поле `text` —
сплошной текст с маркерами `(1)`, `(2)`…, а `tasks[].text` содержит `"(1)"`.

## Счёт и тренировки

- 1 задание = 1 балл; счёт темы = `10 × правильные / всего`.
- 8.0+ два раза подряд → тема освоена.
- «Train all» по категории — микс тем одной `category`.
- «Personal training» — 5 упражнений из слабейших тем, 20 минут.

Категории и их id перечислены в `manifest.json` → `categories`.

## Проверки экспорта

- у каждой темы ровно 5 упражнений;
- в каждом упражнении 6–8 заданий;
- у каждого задания непустой `answer`;
- в `choice` ответ совпадает с одним из `options`;
- все 42 JSON-файла валидны.
