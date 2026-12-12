# Učimo Srpski — учим сербский с русского

**Live:** https://kamelyanov.github.io/uchim_serbskiy_na_russkom/

Дуолинго-подобное веб-приложение для изучения сербского языка с русского.
Учим систему языка, а не фразы: фонетика, падежи, вид и время, синтаксис,
стилистика. В каждом уроке — «инсайт», почему в языке именно так.

## Что внутри

- **9 модулей (A0 → C1)** — сотни уроков и тысячи упражнений
- **Тренажёр грамматики** — 92 темы с правилами и заданиями, уровни A1–C1
- **Словарь** — 3500 пар ядра + карточки со свайпами и «когнат-буст»
- **Лаборатория слов** — словообразовательные семьи (корень + аффиксы)
- **Чтение** — тексты с переводом по тапу
- **Марафоны и тренировка слабых мест** — по аналитике ошибок
- **Личный кабинет** — прогресс курса и модулей, XP, серия дней, выученные
  слова, быстрый повтор слабых тем, дневная цель и настройки интерфейса
- **Озвучка (TTS)**, латиница/кириллица, XP и серия дней, 5 цветовых схем, PWA

Прогресс сохраняется локально, синхронизируется с аккаунтом и поддерживает
экспорт/импорт JSON. Пароли хешируются на сервере через Argon2id; access token
хранится в памяти, refresh token — в HttpOnly SameSite=Strict cookie.

## Технологии

React 19 + TypeScript + Vite 7 + Tailwind CSS v3, lucide-react, canvas-confetti.
Backend: Fastify, Prisma, PostgreSQL, Zod, Argon2id, JWT, Stripe и Nodemailer.

## Запуск

```bash
npm install
npm run dev    # разработка
npm run build  # продакшн-сборка
```

Для API нужен PostgreSQL. Скопируйте `server/.env.example` в `server/.env`,
заполните конфигурацию и запустите:

```bash
npm --prefix server install
npm --prefix server run prisma:generate
npm --prefix server run prisma:migrate
npm --prefix server run prisma:seed  # требуется STRIPE_PRICE_ID
npm run dev:server
```

Vite проксирует `/api` на `127.0.0.1:4000`. Тесты API: `npm run test:server`.
Для локального PostgreSQL можно использовать `server/compose.yaml` (`docker
compose --env-file .env -f compose.yaml up -d` из каталога `server/`).
Выдать администратору роль после его регистрации: `npm --prefix server run
admin:promote -- user@example.com`.

В production frontend и API должны находиться на одном сайте (например,
`app.example.com` и `api.example.com`) за HTTPS reverse proxy; пример для API
— `server/Caddyfile`. Для облачного синка пройденные уроки, выученные слова и
разблокированные модули объединяются без потери данных, а XP и серия дней
вычисляются сервером.

Каждый пуш в `main` автоматически публикует frontend на GitHub Pages
(`.github/workflows/deploy.yml`); API и PostgreSQL разворачиваются отдельно.
