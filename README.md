# 🍳 Tastebase

A modern recipe-sharing platform where people publish their favorite recipes, discover new ideas and build a personal cookbook.

Built as a pet project to practice the current Next.js stack: App Router, React Server Components, Auth.js v5, Prisma and TanStack Query.

![Next.js](https://img.shields.io/badge/Next.js_15-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

## Screenshots

<!-- TODO: add screenshots
| Home | Catalog | Dashboard |
|------|---------|-----------|
| ![home](docs/screens/home.png) | ![catalog](docs/screens/catalog.png) | ![dashboard](docs/screens/dashboard.png) |
-->

## Features

- 🔐 **Auth** — email/password sign-up and login with Auth.js v5 (JWT strategy), protected routes via middleware
- 📖 **Recipe CRUD** — create, edit and delete recipes with photos, ingredients and step-by-step instructions
- 🔎 **Search & filters** — debounced full-text search, category/difficulty filters, sorting by date or popularity; all state lives in the URL so filtered views are shareable
- 📄 **Pagination** — classic paged navigation with `keepPreviousData` for flicker-free page switches
- ❤️ **Favorites** — one-click save with optimistic updates and rollback on error
- 📊 **Dashboard** — personal stats, recipe management, favorites collection
- 👤 **Profile settings** — display name, bio and avatar upload
- 🌗 **Dark / light theme** — system-aware, no flash on load
- ✨ **Polished UI** — glassmorphism, Framer Motion micro-animations, skeleton loading states, toast notifications
- ✅ **Validation everywhere** — single Zod schema validates both the form (react-hook-form) and the API route

## Tech stack

| Layer | Tools |
|-------|-------|
| Framework | Next.js 15 (App Router, RSC), React 19, TypeScript |
| Styling | Tailwind CSS, shadcn/ui, Framer Motion |
| Data | PostgreSQL, Prisma ORM |
| Auth | Auth.js v5 (next-auth), bcryptjs |
| Client state | TanStack Query v5 |
| Forms | React Hook Form + Zod |
| DX | ESLint, Prettier (+ tailwind plugin) |

## Getting started

### Prerequisites

- Node.js 20+
- PostgreSQL 14+ (local or a free instance on [Neon](https://neon.tech) / [Supabase](https://supabase.com))

### Setup

```bash
# 1. clone and install
git clone https://github.com/your-username/tastebase.git
cd tastebase
npm install

# 2. configure environment
cp .env.example .env
# edit .env: set DATABASE_URL and AUTH_SECRET (openssl rand -base64 32)

# 3. create the schema and seed demo data
npm run db:push
npm run db:seed

# 4. run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Demo account after seeding: `demo@tastebase.app` / `demo1234`

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run db:push` | Push Prisma schema to the database |
| `npm run db:seed` | Seed demo users and recipes |
| `npm run db:studio` | Open Prisma Studio |

## Project structure

```
src/
├── app/                  # routes (App Router)
│   ├── (auth)/           # login / register with their own centered layout
│   ├── (main)/           # public pages + dashboard, share header/footer
│   └── api/              # route handlers (thin: parse → service → response)
├── components/
│   ├── ui/               # shadcn/ui primitives
│   ├── layout/           # header, footer, theme toggle, user menu
│   ├── landing/          # home page sections
│   └── shared/           # pagination, empty state, motion helpers
├── features/             # feature modules (components + hooks + schemas + api client)
│   ├── auth/
│   ├── recipes/
│   ├── dashboard/
│   └── profile/
├── services/             # all Prisma access lives here
├── lib/                  # auth config, prisma client, small helpers
├── hooks/                # generic hooks (useDebounce, ...)
├── providers/            # theme + react-query providers
├── constants/            # labels, limits, app meta
├── types/                # shared domain types
├── utils/                # formatting helpers
└── middleware.ts         # route protection (edge, no DB access)
```

### Architecture notes

- **Feature-based structure.** Everything specific to a feature (components, hooks, Zod schemas, API client) lives in its folder under `features/`. Shared primitives stay in `components/`.
- **Service layer.** Route handlers and server components never touch Prisma directly — they call functions from `services/`. Keeps queries reusable and routes readable.
- **Auth config split.** `lib/auth.config.ts` is edge-safe and used by the middleware; `lib/auth.ts` adds the Credentials provider (Prisma + bcrypt) and is only imported in the Node runtime.
- **Server vs client.** Recipe details, dashboard and landing are server components. The catalog is a client island on TanStack Query because of live search/filter/pagination UX.

## Roadmap

- [ ] Comments and ratings
- [ ] Move image storage to S3 (currently files land in `public/uploads`)
- [ ] Recipe import from a URL
- [ ] Shopping list generated from selected recipes
- [ ] i18n (English UI)
- [ ] E2E tests with Playwright

## License

MIT — feel free to use this project for learning purposes.
