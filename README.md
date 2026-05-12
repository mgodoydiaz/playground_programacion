# Playground_Programacion

Plataforma de enseñanza de programación, multi-tenant, controlada por el docente.
Ver [PLAN.md](PLAN.md) para la visión y el roadmap.

**Estado:** Fase 0 — setup inicial.

## Stack

- **Frontend / API:** Next.js 16 (App Router) + TypeScript + Tailwind v4 + shadcn/ui
- **DB:** PostgreSQL 16
- **ORM:** Drizzle
- **Auth:** Auth.js v5 (Google provider) + Drizzle adapter
- **Runtime:** Docker + docker compose

## Quickstart

Requisitos: Docker Desktop con Compose v2.

```bash
# 1. Copiar variables de entorno
cp .env.example .env
cp web/.env.example web/.env

# 2. Generar AUTH_SECRET (corre dentro del contenedor para no necesitar node en el host)
docker compose run --rm web npx auth secret
# Pegar el valor resultante en AUTH_SECRET (en .env y web/.env)

# 3. Levantar todo
docker compose up --build
```

La app queda en http://localhost:3000 y Postgres expuesto en localhost:5433
(remapeado para no chocar con un Postgres local en 5432). Dentro de la red
de Docker el servicio se llama `db:5432`.

### Migraciones de Drizzle

Las migraciones se ejecutan dentro del contenedor `web`:

```bash
# Generar migración a partir del schema
docker compose exec web npm run db:generate

# Aplicar migraciones
docker compose exec web npm run db:migrate

# Push directo (sólo para desarrollo, sin migration files)
docker compose exec web npm run db:push

# Drizzle Studio (UI para inspeccionar la DB)
docker compose exec web npm run db:studio
```

### OAuth Google (cuando arme el flujo de login real)

1. Crear credenciales en https://console.cloud.google.com/apis/credentials
2. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
3. Copiar `Client ID` y `Client secret` en `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`

## Ramas

- `main` — estable, lo que va a producción.
- `dev` — integración de features. Trabajo del día a día.

PRs van de feature-branches → `dev`, y de `dev` → `main` cuando esté listo para release.

## Estructura

```
.
├── PLAN.md                  Visión y roadmap
├── docker-compose.yml       Orquestación de servicios
├── .env.example             Variables para compose (Postgres + Auth)
├── .github/workflows/       CI (typecheck + lint)
└── web/                     App Next.js
    ├── Dockerfile           Multi-stage: dev / builder / runner
    ├── drizzle.config.ts    Config de migraciones
    └── src/
        ├── auth.ts          Auth.js config
        ├── db/              Drizzle client + schema
        └── app/             Rutas (App Router)
```
