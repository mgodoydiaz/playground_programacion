# Ideas secundarias

Espacio para ideas y herramientas que no son del flujo principal, pero que
vale la pena mantener registradas. Si una idea madura, se promueve a un
issue o a una sección del [PLAN.md](PLAN.md).

---

## Herramientas opcionales para el flujo de diseño

Hoy estamos iterando UI directamente en código (`/dev/*` como design playground).
Está funcionando, pero hay otras herramientas que pueden aportar en momentos
específicos. Aquí queda el resumen para no olvidarlas.

### v0.dev (Vercel)

- **Qué es:** generador de componentes React + shadcn desde prompts en lenguaje
  natural. Te baja el código directo y lo podés pegar al proyecto.
- **Cuándo sirve:**
  - Explorar 3-4 variantes de un layout en 5 minutos antes de comprometerse.
  - Arrancar un componente complejo (ej. un date-picker con shadcn) sin partir
    de cero.
  - Cuando uno está bloqueado y necesita un "primer borrador" para reaccionar.
- **Cuándo no:** cuando ya tenés criterio claro de cómo quieres algo —
  los outputs son genéricos y suelen necesitar reimplementación.
- **Link:** https://v0.dev

### Excalidraw

- **Qué es:** pizarra digital tipo "papel cuadriculado". Cajas, flechas, texto.
  Estética de wireframe a mano.
- **Cuándo sirve:**
  - Sketchear un flujo (ej. "qué pasa cuando un alumno termina una lección")
    antes de pensar en UI.
  - Diagramas de arquitectura rápidos para discutir.
  - Mockups ultra low-fi para alinear ideas con alguien que no es dev (un
    docente, un decano).
- **Cuándo no:** para mockups de alta fidelidad — para eso Figma.
- **Link:** https://excalidraw.com (no necesita login).

### Figma (descartado por ahora)

- Standard de la industria, pero el costo de aprenderlo + mantener mockups
  sincronizados con el código no compensa para un solo dev.
- Se reconsidera si en algún momento se suma un diseñador al equipo, o si hay
  que presentar mockups a stakeholders externos antes de codear.

---

## Ideas de producto a explorar más adelante

Cosas mencionadas pero que no están en MVP. Se anotan aquí para no perderlas.

- **Feed de noticias / gamificación social:** "Carolina lleva una racha de 12
  días", "Sebastián completó el capítulo Listas". Inspira competencia sana
  sin ser tóxico (estilo Strava). _Maquetado en `/dev/home`._
- **Estados vacíos:** qué muestra la plataforma cuando el alumno recién entra
  y no tiene racha, no hay "continuar". Onboarding suave vs CTA grande.
- **Filtros y orden de cursos:** cuando un alumno tenga más de un curso
  (todavía no es el caso en MVP), definir orden por progreso vs urgencia de
  deadline.
- **Notificaciones:** bell con dropdown vs página dedicada `/notificaciones`.

---

## Decisiones de UI ya tomadas

Para no re-discutir lo mismo en futuras iteraciones.

- **Paleta:** Cálida (stone + amber + rose). Aplicada en
  [src/app/page.tsx](web/src/app/page.tsx).
- **Tipografía:** IBM Plex Sans (body) + IBM Plex Mono (decoración técnica),
  cargada con `next/font/google` en
  [src/app/layout.tsx](web/src/app/layout.tsx).
- **Ruta de diseño:** `/dev/*` con layout propio. El comparativo que sirvió
  para tomar las decisiones quedó archivado en `/dev/palettes` y
  `/dev/typography`.
