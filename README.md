# Tastebase

Сайт с рецептами: можно публиковать свои, искать чужие и сохранять в избранное.

Стек: Next.js 15, React 19, Auth.js, Prisma, PostgreSQL, TanStack Query, Tailwind.

## Запуск

Нужны Node 20+ и PostgreSQL.

```bash
npm install
cp .env.example .env
# в .env: DATABASE_URL и AUTH_SECRET
npm run db:push
npm run db:seed
npm run dev
```

Демо-аккаунт после сида: `demo@tastebase.app` / `demo1234`

## Скрипты

- `npm run dev` — локальный сервер
- `npm run build` — продакшен-сборка
- `npm run db:push` — схема в БД
- `npm run db:seed` — демо-данные
- `npm run db:studio` — Prisma Studio

## Структура

```
src/app          — страницы и API
src/features     — UI и хуки по фичам
src/services     — работа с Prisma
src/components   — общие компоненты
```

MIT
