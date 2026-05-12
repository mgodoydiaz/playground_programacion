# Plan — Playground_Programacion

**Versión:** 0.1 (borrador para revisión)
**Fecha:** 2026-05-07
**Owner:** mgodoydiaz
**Estado:** propuesta inicial — leer y discutir antes de empezar a construir

---

## 1. Visión

Plataforma web propia para la enseñanza de programación, inspirada en **coddy.tech** y **codecademy**, pero con dos diferencias críticas:

1. **El docente tiene control total** — del contenido, del acceso, y del tracking del alumno (cosa que coddy no permite, y que hoy se suple con un scraper).
2. **Multi-tenant por organización** — pensada para que cada universidad/colegio/curso pueda tener su propio espacio aislado.

**Caso de uso ancla:** reemplazar progresivamente el uso de coddy.tech en el curso **PCI1118 — UCT**, manteniendo lo que funciona (gamificación, bloques de teoría/práctica/desafío) y agregando lo que falta (control docente, tracking real, integración con evaluaciones).

---

## 2. Alcance funcional (MVP → v1 → v2)

### MVP — lo mínimo para usar en clase
- Login con Google (Gmail) usando OAuth.
- Roles: **profesor** y **alumno**.
- **Organizaciones** (ej. "UCT"), con **cursos/secciones** dentro (ej. "PCI1118-2026-1").
- Profesor puede crear/editar **lecciones** con tres tipos de bloque:
  - **Teoría** — texto + código de ejemplo (no editable por alumno).
  - **Alternativa** — pregunta con N opciones, una correcta.
  - **Desafío de programación** — enunciado + tests + editor de código + terminal.
- Alumno resuelve y la plataforma marca avance.
- Profesor ve un **dashboard de avance** por alumno y por sección.
- Tracking básico: tiempo en cada bloque, intentos, fecha/hora, IP.

### v1 — lo que hace que valga la pena migrar
- Importar curriculum desde el JSON de coddy ya extraído (`resumen_bloques.json`).
- Importar banco de preguntas QTI desde Blackboard (ya tienes la skill).
- Exportar reportes a Excel (manteniendo flujo del scraper actual).
- Streak / XP / racha (gamificación tipo coddy).
- Comentarios del profesor por intento del alumno.

### v2 — lo que coddy no tiene
- Cruce con notas formales de Blackboard (RUT del alumno).
- Detección de copia entre alumnos (similitud de código).
- Sandbox de ejecución para Python/JS en el navegador (Pyodide / WebContainers).
- Vistas para apoderados (opcional).
- App móvil (opcional, lejano).

**Recomendación:** alcance del primer commit funcional = MVP. No dispersarse en v1/v2 hasta que el MVP esté en producción con un piloto real (ej. una sección de PCI1118).

---

## 3. Arquitectura propuesta

### 3.1 Decisión clave: monolito modular vs servicios

**Recomendación: monolito modular** (un solo backend, módulos separados internamente).

| Razón | Detalle |
|---|---|
| Equipo de 1 | Microservicios suman complejidad operacional sin beneficio. |
| Iteración rápida | El producto va a cambiar mucho los primeros 6 meses. |
| Costos | Un solo deploy, una sola DB, hosting en un solo lugar. |
| Escala esperada | Cientos de alumnos, no millones. |

### 3.2 Stack recomendado

| Capa | Elección | Alternativa | Por qué |
|---|---|---|---|
| **Frontend** | **Next.js 15 (App Router) + React + TypeScript** | SvelteKit, Remix | Mismo stack que coddy → curva de aprendizaje gratis al ya conocer su estructura. Server Components reducen JS al cliente. |
| **UI** | **Tailwind + shadcn/ui** | Mantine, MUI | Rápido para prototipar, look profesional sin pelear CSS. |
| **Editor de código** | **Monaco Editor** (el mismo de VSCode) | CodeMirror 6 | Familiar para alumnos, soporta Python/JS/etc. |
| **Terminal** | **xterm.js** | — | Estándar de facto. |
| **Ejecución de código** | **Pyodide (Python en browser)** + **WebContainers (JS/Node)** | Backend con Docker sandboxed | Cero costo de servidor para correr código del alumno. Más seguro (no se ejecuta en tu infra). |
| **Backend / API** | **Next.js API routes + Server Actions** o **tRPC** | FastAPI separado | Una sola codebase TS. tRPC da type-safety end-to-end. |
| **DB** | **PostgreSQL** (Neon o Supabase) | Firebase Firestore | Pediste PostgreSQL primero. Mejor para reportes (SQL). Multi-tenant fácil con `organization_id`. |
| **ORM** | **Drizzle** o **Prisma** | SQL crudo | Drizzle es más rápido y tiene migraciones limpias. Prisma tiene mejor tooling. |
| **Auth** | **Auth.js (NextAuth) con Google provider** | Clerk, Supabase Auth | Gratis, controlas todo. Clerk es más cómodo pero pago. |
| **Storage** | **Cloudflare R2** o **S3** | — | Para subidas del alumno (capturas, archivos). |
| **Hosting** | **Vercel** (frontend) + **Neon** (DB) | Railway, Fly.io | Free tier generoso para empezar. |
| **Observabilidad** | **Sentry** + **Posthog** (opcional) | — | Errores + analytics de uso del alumno. |

### 3.3 Sobre Firebase como alternativa

Lo dejas como opción "no descartada". Mi sugerencia:

- **No mezclar.** Decide PostgreSQL **o** Firestore, no ambos.
- **PostgreSQL gana** para este caso porque:
  - Reportes con SQL son triviales (avance por sección, percentiles, etc.).
  - Multi-tenant con `organization_id` y row-level-security es estándar.
  - El historial append-only del scraper actual es trivialmente un table en Postgres.
- **Firestore tendría sentido si** quisieras que múltiples alumnos editen un mismo doc en tiempo real, lo cual no es el caso aquí.

**Decisión sugerida: PostgreSQL, cerrar puerta a Firebase.**

### 3.4 Diagrama lógico

```
┌─────────────────────────────────────────────────────────┐
│  Browser (alumno)                                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐               │
│  │  Texto   │  │  Editor  │  │ Terminal │               │
│  │ (lección)│  │ (Monaco) │  │ (xterm)  │               │
│  └──────────┘  └────┬─────┘  └────┬─────┘               │
│                     │              │                      │
│                     ▼              ▼                      │
│          ┌────────────────────────────┐                  │
│          │ Pyodide / WebContainers     │                  │
│          │ (ejecución client-side)     │                  │
│          └────────────────────────────┘                  │
└──────────────────────┬──────────────────────────────────┘
                       │ submit avance / heartbeat
                       ▼
        ┌───────────────────────────────┐
        │  Next.js API (Vercel)          │
        │  - Auth (Google OAuth)         │
        │  - tRPC / API routes           │
        │  - Server Actions              │
        └───────────────┬───────────────┘
                        │
                        ▼
        ┌───────────────────────────────┐
        │  PostgreSQL (Neon)             │
        │  Schema multi-tenant:          │
        │  organizations → courses →     │
        │  sections → lessons → blocks   │
        │  + users, attempts, activity   │
        └───────────────────────────────┘
```

---

## 4. Modelo de datos (borrador)

Schema relacional, ya pensando en multi-tenant. Cada tabla con `organization_id` excepto las globales.

### Tablas globales
- **organizations** — `id, name, slug, created_at`
- **users** — `id, email (unique), display_name, avatar_url, created_at`
- **memberships** — `user_id, organization_id, role` (`profesor` / `alumno`), `unique(user_id, org_id)`

### Tablas de contenido (por organización)
- **courses** — `id, org_id, name, code (ej. "PCI1118"), year, semester`
- **sections** — `id, course_id, name (ej. "Sección 4"), starts_at, ends_at`
- **enrollments** — `section_id, user_id, role_in_section` (alumno o ayudante)
- **journeys** — `id, org_id, name, slug` (ej. "Python")
- **modules** — `id, journey_id, name, order` (ej. "Fundamentals")
- **chapters** — `id, module_id, name, order` (ej. "Variables")
- **lessons** — `id, chapter_id, title, type, content_md, order` (un capítulo agrupa lecciones)
- **blocks** — `id, lesson_id, type, payload_json, order, points`
  - `type` ∈ `theory | mcq | code_challenge | project`
  - `payload_json` cambia según tipo:
    - `theory`: `{ markdown, code_sample }`
    - `mcq`: `{ question, options[], correct_index, explanation }`
    - `code_challenge`: `{ statement, starter_code, language, tests[], hints[] }`

### Tablas de avance (por alumno)
- **block_attempts** — `id, user_id, block_id, started_at, finished_at, success, code_submitted, time_spent_ms, ip_address, user_agent`
- **lesson_progress** — `user_id, lesson_id, blocks_completed, last_activity_at`
- **xp_events** — `id, user_id, amount, reason, ref_block_id, created_at`
- **streaks** — `user_id, current_streak, longest_streak, last_active_date`
- **activity_log** — `id, user_id, event_type, payload_json, ip_address, created_at` (granularidad fina, append-only — equivale a tu `historial_lecturas.csv` actual).

### Multi-tenant — ¿cómo aislar?

Tres opciones; recomiendo **(B)**:

| Opción | Descripción | Pro | Contra |
|---|---|---|---|
| A | DB por organización | Aislamiento total | Complejo operacionalmente, no escala |
| **B** | **Schema único + `organization_id` + RLS de Postgres** | Simple, escala, RLS evita leaks | Hay que ser disciplinado en queries |
| C | Schema por organización en misma DB | Aislamiento medio | Migraciones N veces |

---

## 5. Tracking del alumno — qué guardar y cómo

Lo que pediste registrar:

### IP de conexión
- Capturar en cada `block_attempt` y en `activity_log`.
- **Importante:** mostrar en términos de uso que se registra IP. Si no, problema de privacidad/GDPR-equivalente. Lo conversamos antes de implementar.
- Guardar IP **hasheada con sal** si solo es para detección de patrones, o en claro si el docente necesita verla (tu decisión).

### Tiempo en cada bloque
- Heartbeat cada N segundos desde el cliente mientras la pestaña está activa (Page Visibility API).
- Server reconcilia: si pasan >5 min sin heartbeat, cierra el "intento" automáticamente.

### Avance
- `block_attempts.success` para resultado.
- `lesson_progress` y `xp_events` para acumulado.
- `activity_log` para granularidad fina (botones presionados, ejecuciones de código, etc.).

### Reportes para el docente
- Dashboard live: % avance por alumno por sección.
- Export a Excel (mantener compatibilidad con tu workflow actual del scraper).
- Alertas: alumno sin actividad >7 días, alumno bajo P25, etc. (lo mismo que tu Fase 5 del scraper).

---

## 6. Las "tres ventanas" — UX de la lección

Pediste: **texto, código, terminal**. Diseño propuesto:

```
┌─────────────────────────────────────────────────────────┐
│ Header: lección, progreso, XP                            │
├─────────────────────────┬───────────────────────────────┤
│                         │                                │
│  TEXTO                  │   EDITOR (Monaco)              │
│  - markdown             │   - syntax highlight            │
│  - code blocks          │   - autocompletado básico       │
│  - alternativas inline  │   - botón "Ejecutar"            │
│                         │                                │
│                         ├───────────────────────────────┤
│                         │   TERMINAL (xterm.js)          │
│                         │   - stdout/stderr de Pyodide    │
│                         │   - input interactivo           │
│                         │   - tests (verde/rojo)          │
└─────────────────────────┴───────────────────────────────┘
```

- **Si el bloque es teoría:** ocupa todo el ancho, sin editor.
- **Si es alternativa:** texto + las opciones inline, no necesita editor.
- **Si es desafío de código:** layout completo de tres paneles.

Responsive: en mobile, los paneles se vuelven tabs.

---

## 7. Roadmap por fases

### Fase 0 — Setup (1–2 días)
- `git init`, repo en GitHub.
- Next.js 15 + TS + Tailwind + shadcn.
- Drizzle + Postgres en Neon.
- Auth.js con Google.
- CI básico (typecheck + lint en PRs).

### Fase 1 — Tablas y seed (2–3 días)
- Schema multi-tenant.
- Seed con: 1 organización (UCT), 1 curso (PCI1118), 1 sección, 38 alumnos importados desde `usuarios_master.xlsx`.
- Importar curriculum desde `resumen_bloques.json`.

### Fase 2 — UI básica del alumno (3–5 días)
- Login Google.
- Lista de cursos / secciones / capítulos.
- Vista de lección con los 3 paneles (estáticos, sin ejecución todavía).

### Fase 3 — Bloque de teoría y alternativa (2–3 días)
- Renderizar markdown.
- MCQ con persistencia de respuesta en `block_attempts`.

### Fase 4 — Bloque de desafío de código (5–7 días)
- Monaco + xterm.
- Pyodide para Python.
- Runner de tests.

### Fase 5 — Tracking detallado (2–3 días)
- Heartbeat de tiempo.
- IP, user agent.
- `activity_log` granular.

### Fase 6 — Dashboard del docente (3–5 días)
- Vista de sección (tabla de alumnos × avance).
- Vista por alumno (timeline de actividad).
- Export a Excel.

### Fase 7 — Piloto (1 semana)
- 1 sección real de PCI1118 usándola en clase.
- Bug bash, fixes.

**Total estimado:** ~5 semanas de trabajo dedicado para llegar al MVP en piloto.

---

## 8. Riesgos y decisiones abiertas (a conversar contigo)

1. **PostgreSQL vs Firebase** — recomiendo cerrar a Postgres. ¿De acuerdo?
2. **IP del alumno** — registrar en claro o hasheada? Implica disclosure en términos.
3. **Ejecución de código** — Pyodide en browser (gratis, seguro) vs sandbox propio (control fino, costo, complejidad). Recomiendo Pyodide para MVP.
4. **Coddy en paralelo** — ¿la plataforma reemplaza coddy o convive con él? Si convive, ¿importamos avance del scraper como historial inicial?
5. **Acceso del Drive (1M7BXaLpjh1modESfHs0f7QFOJBgFXFOZ)** — yo no puedo leer Drive directamente. Necesito que descargues los archivos relevantes a `Playground_Programacion/material_referencia/` para procesarlos.
6. **`/remote-control`** — pusiste eso al final del mensaje, no es un slash command que reconozca. ¿Era una intención (control remoto del editor del alumno por el profe?) o un comando que querías invocar?
7. **Apertura del proyecto** — ¿abierto a otras organizaciones desde el día 1, o cerrado a UCT mientras maduramos?

---

## 9. Próximos pasos sugeridos

Una vez que leas y comentemos este plan:

1. Resolver las 7 decisiones abiertas de la sección 8.
2. Confirmar stack final.
3. Decidir si arrancamos por Fase 0 (setup) o si quieres primero un wireframe/mockup de la pantalla del alumno.
4. Tú descargas los materiales relevantes del Drive a una subcarpeta del proyecto.
5. `git init` y arrancar.

---

**Nota final:** este es un plan inicial pensado en sentar bases sólidas, no la verdad final. Espero correcciones — sobre todo en la sección 4 (modelo de datos) y la sección 8 (decisiones abiertas).
