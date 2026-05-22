import Link from "next/link";

const mockTeacher = {
  name: "Carolina González",
  shortName: "Carolina",
  avatar: "CG",
};

const mockOrg = { slug: "UCT" };

const mockCourse = {
  code: "PCI1118",
  name: "Programación I",
  section: "Sección 4",
  totalStudents: 38,
};

const mockStats = [
  {
    label: "Alumnos",
    value: "38",
    sub: "matriculados en la sección",
    tone: "neutral" as const,
  },
  {
    label: "Activos esta semana",
    value: "28",
    sub: "74% de la sección",
    tone: "good" as const,
  },
  {
    label: "Avance promedio",
    value: "65%",
    sub: "+8% vs hace 2 semanas",
    tone: "good" as const,
  },
  {
    label: "Sin actividad > 7 d",
    value: "4",
    sub: "requieren atención",
    tone: "warn" as const,
  },
];

type Alert = {
  severity: "high" | "med";
  label: string;
  text: string;
  cta: string;
};

const mockAlerts: Alert[] = [
  {
    severity: "high",
    label: "Inactividad",
    text: "Diego M., Paula R., Andrea L. y 1 más sin actividad hace +7 días.",
    cta: "Ver alumnos",
  },
  {
    severity: "med",
    label: "Bajo P25",
    text: "5 alumnos están bajo el percentil 25 de avance en la sección.",
    cta: "Ver listado",
  },
  {
    severity: "med",
    label: "Intentos repetidos",
    text: "El desafío 'Fibonacci recursivo' tiene 14 intentos fallidos en las últimas 24 h.",
    cta: "Revisar bloque",
  },
];

type StudentRow = {
  initials: string;
  name: string;
  progress: number;
  lastActive: string;
  status: "ok" | "low" | "stale" | "top";
};

const mockStudents: StudentRow[] = [
  {
    initials: "SO",
    name: "Sebastián Olivares",
    progress: 92,
    lastActive: "hace 2 h",
    status: "top",
  },
  {
    initials: "PR",
    name: "Paula Riquelme",
    progress: 78,
    lastActive: "hoy",
    status: "ok",
  },
  {
    initials: "MG",
    name: "Miguel Godoy",
    progress: 40,
    lastActive: "hoy",
    status: "ok",
  },
  {
    initials: "DM",
    name: "Diego Muñoz",
    progress: 14,
    lastActive: "hace 9 días",
    status: "stale",
  },
  {
    initials: "AL",
    name: "Andrea Lagos",
    progress: 22,
    lastActive: "hace 12 días",
    status: "stale",
  },
  {
    initials: "JC",
    name: "Javiera Cárdenas",
    progress: 31,
    lastActive: "ayer",
    status: "low",
  },
];

export default function DevTeacherHomePage() {
  return (
    <main className="bg-stone-50">
      <WireframeBanner />
      <TopBar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <Greeting />
        <StatsHero />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-12">
            <StudentsSection />
          </div>

          <div className="space-y-12">
            <AttentionAlerts />
            <QuickActions />
          </div>
        </div>

        <IterationIdeas />
      </div>
    </main>
  );
}

function WireframeBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900 sm:px-10">
      <span className="font-mono uppercase tracking-wider">Wireframe</span> ·
      vista del profesor · datos mock
    </div>
  );
}

function TopBar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-10">
        <Link href="/dev/teacher-home" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-stone-900 text-stone-50">
            {"{}"}
          </span>
          <span className="hidden font-mono text-sm font-medium sm:inline">
            playground
          </span>
        </Link>
        <div className="hidden items-center gap-2 text-sm text-stone-500 sm:flex">
          <span>/</span>
          <span>{mockOrg.slug}</span>
          <span>/</span>
          <span className="text-stone-700">{mockCourse.code}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden rounded-md bg-amber-100 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-900 sm:inline">
            Profesor
          </span>
          <button
            aria-label="Notificaciones"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100"
          >
            <BellGlyph />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
          </button>
          <div className="flex items-center gap-2 rounded-md border border-stone-200 px-2 py-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-200 text-xs font-semibold text-amber-900">
              {mockTeacher.avatar}
            </span>
            <span className="hidden text-sm text-stone-700 sm:inline">
              {mockTeacher.shortName}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function BellGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function Greeting() {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
        {mockCourse.code} · {mockCourse.name} · {mockCourse.section}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        Hola, Prof. {mockTeacher.shortName}.
      </h1>
      <p className="mt-1 text-sm text-stone-500">
        Resumen de tu sección al día de hoy.
      </p>
    </div>
  );
}

function StatsHero() {
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {mockStats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </section>
  );
}

function StatCard({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "neutral" | "good" | "warn";
}) {
  const toneClasses = {
    neutral: "border-stone-200 bg-white",
    good: "border-stone-200 bg-white",
    warn: "border-rose-200 bg-rose-50/60",
  }[tone];
  const valueColor = {
    neutral: "text-stone-900",
    good: "text-stone-900",
    warn: "text-rose-700",
  }[tone];
  return (
    <div className={`rounded-xl border p-5 ${toneClasses}`}>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
        {label}
      </p>
      <p className={`mt-2 text-3xl font-semibold tracking-tight ${valueColor}`}>
        {value}
      </p>
      <p className="mt-1 text-xs text-stone-500">{sub}</p>
    </div>
  );
}

function AttentionAlerts() {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Necesita tu atención
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
          {mockAlerts.length} alertas
        </span>
      </div>
      <ul className="space-y-3">
        {mockAlerts.map((a, i) => (
          <li
            key={i}
            className={`overflow-hidden rounded-xl border p-4 ${
              a.severity === "high"
                ? "border-rose-200 bg-rose-50/60"
                : "border-amber-200 bg-amber-50/60"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`inline-flex h-6 shrink-0 items-center rounded px-1.5 font-mono text-[10px] uppercase tracking-wider ${
                  a.severity === "high"
                    ? "bg-rose-200 text-rose-900"
                    : "bg-amber-200 text-amber-900"
                }`}
              >
                {a.label}
              </span>
              <p className="flex-1 text-sm leading-snug text-stone-800">
                {a.text}
              </p>
            </div>
            <div className="mt-3 flex justify-end">
              <button className="text-xs font-medium text-stone-900 underline-offset-4 hover:underline">
                {a.cta} →
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StudentsSection() {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Alumnos
        </h2>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <button className="rounded-md border border-stone-200 px-2 py-1 hover:bg-stone-100">
            Avance ↓
          </button>
          <button className="rounded-md border border-stone-200 px-2 py-1 hover:bg-stone-100">
            Exportar
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        <ul>
          {mockStudents.map((s, i) => (
            <li
              key={s.initials + s.name}
              className={`flex items-center gap-3 px-4 py-3 ${
                i !== 0 ? "border-t border-stone-100" : ""
              }`}
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold text-stone-700">
                {s.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="truncate text-sm font-medium text-stone-900">
                    {s.name}
                  </p>
                  <StudentStatus status={s.status} />
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-100">
                    <div
                      className={`h-full rounded-full ${
                        s.status === "stale"
                          ? "bg-stone-300"
                          : s.status === "low"
                            ? "bg-rose-400"
                            : "bg-amber-400"
                      }`}
                      style={{ width: `${s.progress}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right font-mono text-[11px] text-stone-600">
                    {s.progress}%
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-stone-500">
                  Última actividad: {s.lastActive}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-2 text-[11px] text-stone-500">
        Mostrando 6 de {mockCourse.totalStudents}. Click en un alumno para ver
        su detalle, intentos y comentarios.
      </p>
    </section>
  );
}

function StudentStatus({ status }: { status: StudentRow["status"] }) {
  const styles: Record<StudentRow["status"], { bg: string; label: string }> = {
    top: { bg: "bg-emerald-100 text-emerald-700", label: "Top" },
    ok: { bg: "bg-stone-100 text-stone-700", label: "OK" },
    low: { bg: "bg-amber-100 text-amber-800", label: "Bajo" },
    stale: { bg: "bg-rose-100 text-rose-700", label: "Inactivo" },
  };
  const s = styles[status];
  return (
    <span
      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${s.bg}`}
    >
      {s.label}
    </span>
  );
}

function QuickActions() {
  const actions = [
    {
      label: "Editar curriculum",
      sub: "Agregar o reordenar lecciones del curso",
    },
    {
      label: "Crear bloque nuevo",
      sub: "Teoría, alternativa o desafío de código",
    },
    {
      label: "Exportar a Excel",
      sub: "Avance de la sección con un click",
    },
    {
      label: "Mensaje a la sección",
      sub: "Aviso al feed de actividad de tus alumnos",
    },
  ];
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-stone-900">
        Acciones rápidas
      </h2>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {actions.map((a) => (
          <button
            key={a.label}
            className="group flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-sm"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-amber-100 text-amber-900"
            >
              <PlusGlyph />
            </span>
            <div>
              <p className="text-sm font-semibold text-stone-900">{a.label}</p>
              <p className="mt-0.5 text-xs text-stone-500">{a.sub}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function PlusGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IterationIdeas() {
  const ideas = [
    {
      label: "Detalle de alumno",
      detail:
        "Página /alumnos/[id] con timeline de actividad, intentos por bloque, comentarios. Pieza clave para reemplazar el scraper.",
    },
    {
      label: "Comparar secciones",
      detail:
        "Si dictas el mismo curso en 2 secciones, ¿cómo comparas avances lado a lado sin abrir 2 pestañas?",
    },
    {
      label: "Multi-curso",
      detail:
        "Cuando el profe dicta 3 cursos a la vez. ¿Selector arriba, dashboard agregado, o página por curso?",
    },
  ];

  return (
    <section className="mt-16 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-900">
        Ideas para iterar contigo
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-900">
        ¿Qué le falta a la vista del profesor?
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {ideas.map((i) => (
          <li
            key={i.label}
            className="rounded-lg border border-amber-200 bg-white p-4"
          >
            <p className="text-sm font-semibold text-stone-900">{i.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-stone-600">
              {i.detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
