# TODO — Pendientes priorizados

Snapshot al 2026-05-22. Para contexto completo ver
[CLAUDE.md](CLAUDE.md) y [PLAN.md](PLAN.md).

## Prioridad 1 — cablear los wireframes entre sí (~30 min)

Trabajo de "stitch" para dejar el flujo navegable. Hoy cada `/dev/*` es una
página aislada.

- [ ] "Continuar lección" en `/dev/home` → `/dev/lesson/theory`.
- [ ] Click en alumno desde `/dev/teacher-home` → `/dev/student-detail`.
- [ ] Click en sección desde `/dev/teacher-overview` → `/dev/teacher-home`.
- [ ] Navegación entre bloques de lección (`theory` → `mcq` → `code`).

## Prioridad 2 — Fase 1 del PLAN: schema multi-tenant + seed

Drizzle: `organizations`, `memberships`, `courses`, `sections`, `lessons`,
`blocks`, `attempts`, `activity_log`. RLS con `organization_id` (PLAN §4).

- [ ] Definir schemas Drizzle.
- [ ] Migración inicial.
- [ ] Seed con UCT / PCI1118-S4 + 38 alumnos desde `usuarios_master.xlsx`.

## Prioridad 3 — Estados vacíos

- [ ] Primer login del alumno (sin racha, sin "continuar"): onboarding suave
      vs CTA grande. Decisión pendiente.

## Prioridad 4 — Editor real (Fase 4 del PLAN, ~5-7 días)

- [ ] Monaco + Pyodide para reemplazar el mock de `/dev/lesson/code`.

---

## Bloqueantes para producción (no para MVP interno)

Ver pie de [/dev/student-detail](web/src/app/dev/student-detail/page.tsx) y
[ideas_secundarias.md](ideas_secundarias.md).

- [ ] Disclosure de tracking (IP, dispositivo) en términos antes de almacenar.
- [ ] Política de retención de IPs (claro vs hash, plazo).
- [ ] RUT visible vs hasheado.
- [ ] Compliance Ley 19.628 (Chile).

---

## Infra

- [ ] Configurar remote de git (`origin`) — actualmente el repo es local-only,
      el push no tiene destino.
