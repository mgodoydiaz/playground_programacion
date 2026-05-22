# Playground_Programacion — handoff

Plataforma web multi-tenant para enseñanza de programación. Reemplazo
controlado por el docente de coddy.tech, anclada al curso PCI1118 (UCT).

**Fase actual:** 0 → 1 (setup terminado, schema de dominio pendiente).
**Ver visión completa:** [PLAN.md](PLAN.md).

## Quickstart

```powershell
docker compose up --build      # web en localhost:3000, postgres en 5433
```

Para apagar sin perder data: `docker compose down` (sin `-v`).

Si Turbopack no toma una ruta nueva en Windows + Docker, `docker compose
restart web` lo arregla. Es fricción conocida del file-watching.

## Stack y decisiones cerradas

- Next.js 16 (App Router) + React 19 + TS + Tailwind v4 + shadcn (estilo `base-nova`).
- PostgreSQL 16 + Drizzle ORM. Multi-tenant con `organization_id` + RLS (Plan §4).
- Auth.js v5 con Google provider + Drizzle adapter. Smoke test en `/`.
- **Paleta:** cálida — `stone` (surface) + `amber` (acento A) + `rose` (acento B).
- **Tipografía:** IBM Plex Sans + IBM Plex Mono, cargadas con `next/font/google`
  en [web/src/app/layout.tsx](web/src/app/layout.tsx).
- Wireframes viven en `/dev/*` con layout propio. Carpetas con `_` (ej.
  `_components/`) son privadas, no se enrutan.

## Rutas hoy

| Ruta | Estado |
|---|---|
| `/` | Login real con paleta cálida aplicada |
| `/dev` | Índice del design playground |
| `/dev/home` | Wireframe home alumno |
| `/dev/teacher-overview` | Wireframe profesor multi-sección |
| `/dev/teacher-home` | Wireframe profesor una sección |
| `/dev/student-detail` | Wireframe detalle de alumno (reemplazo del scraper) |
| `/dev/lesson` + `/theory`, `/mcq`, `/code` | 3 tipos de bloque de lección |
| `/dev/palettes`, `/dev/typography` | Archivo de comparativas |

Wireframes son páginas estáticas con datos mock. No tocan DB.

## Pendientes priorizados

1. **Cablear los wireframes entre sí** (~30 min). "Continuar lección" del home
   debe llevar a `/dev/lesson/theory`; click en alumno del teacher-home a
   `/dev/student-detail`; etc. Trabajo de "stitch", deja el flujo navegable.
2. **Fase 1 del PLAN — schema multi-tenant + seed.** Drizzle: organizations,
   memberships, courses, sections, lessons, blocks, attempts, activity_log.
   Seed con UCT/PCI1118-S4 + 38 alumnos importados de `usuarios_master.xlsx`.
3. **Estados vacíos.** Primer login del alumno sin racha, sin "continuar".
   Onboarding suave vs CTA grande.
4. **Editor real (Fase 4).** Monaco + Pyodide. Reemplaza el mock de
   `/dev/lesson/code`. El más ambicioso, ~5-7 días.

## Bloqueantes para producción

Anotados en [ideas_secundarias.md](ideas_secundarias.md) y al pie de
[/dev/student-detail](web/src/app/dev/student-detail/page.tsx):

- Disclosure de tracking (IP, dispositivo) en términos antes de almacenar.
- Política de retención de IPs (en claro vs hash, plazo).
- RUT visible vs hasheado.
- Ley 19.628 (Chile) — protección de datos personales.

## Convenciones del repo

- Wireframes nuevos van bajo `/dev/{slug}/page.tsx`. Si comparten estructura,
  extraer a `/dev/{slug}/_components/`.
- Cualquier ruta nueva debe sumarse al nav del layout `web/src/app/dev/layout.tsx`
  y al índice `web/src/app/dev/page.tsx`.
- Tokens semánticos para producto real (`text-muted-foreground`, `bg-card`).
  Colores literales (`stone-950`, `amber-400`) solo en paneles "branded" que
  no cambian con tema.
- `next/font/google` es obligatorio para fuentes — nada de `<link>` a Google
  Fonts (zero CLS + self-host en build).

## Antes de tocar Next 16

Hay breaking changes vs versiones anteriores. Las APIs relevantes están en
`web/node_modules/next/dist/docs/` — leer antes de hacer cambios estructurales.
El patrón `form action={async () => { "use server"; ... }}` sigue válido.

## Bitácora de sesiones

- **2026-05-07 →:** scaffold Next 16 + Drizzle + Auth.js en Docker (commit `de19f45`).
- **2026-05-12:** migración inicial Drizzle de tablas de Auth.js (`fd2b195`).
- **2026-05-12:** landing con login Google como smoke test fase 0 (`385151d`).
- **2026-05-19:** ronda larga de diseño — paleta cálida + IBM Plex elegidas
  vía comparativa en `/dev/palettes` y `/dev/typography`. 6 wireframes
  construidos (home alumno, profesor general, profesor sección, detalle
  alumno, 3 tipos de bloque de lección).
- **2026-05-20:** consolidación de estado en CLAUDE.md y PManager.
