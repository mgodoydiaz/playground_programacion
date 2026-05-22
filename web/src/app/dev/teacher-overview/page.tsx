import Link from "next/link";

const mockTeacher = { shortName: "Carolina", avatar: "CG" };
const mockOrg = { slug: "UCT" };

type Section = {
  code: string;
  name: string;
  section: string;
  semester: string;
  students: number;
  active: number;
  avgProgress: number;
  alerts: number;
  trend: "up" | "down" | "flat";
};

const mockSections: Section[] = [
  {
    code: "PCI1118",
    name: "Programación I",
    section: "Sección 4",
    semester: "2026-1",
    students: 38,
    active: 28,
    avgProgress: 65,
    alerts: 4,
    trend: "up",
  },
  {
    code: "PCI1118",
    name: "Programación I",
    section: "Sección 7",
    semester: "2026-1",
    students: 35,
    active: 30,
    avgProgress: 71,
    alerts: 1,
    trend: "up",
  },
  {
    code: "PCI2210",
    name: "Estructuras de Datos",
    section: "Sección 2",
    semester: "2026-1",
    students: 24,
    active: 12,
    avgProgress: 28,
    alerts: 7,
    trend: "down",
  },
];

const mockGlobalStats = [
  { label: "Secciones activas", value: "3", sub: "semestre 2026-1" },
  { label: "Alumnos en total", value: "97", sub: "matriculados" },
  { label: "Alertas abiertas", value: "12", sub: "en las 3 secciones", tone: "warn" as const },
  { label: "Avance ponderado", value: "55%", sub: "+6% vs hace 2 semanas" },
];

export default function DevTeacherOverviewPage() {
  return (
    <main className="bg-stone-50">
      <WireframeBanner />
      <TopBar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <Greeting />
        <GlobalStats />

        <section className="mt-12">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold tracking-tight text-stone-900">
              Tus secciones
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
              {mockSections.length} secciones · semestre 2026-1
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {mockSections.map((s, i) => (
              <SectionCard key={i} section={s} />
            ))}
          </div>
        </section>

        <DesignNote />
      </div>
    </main>
  );
}

function WireframeBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900 sm:px-10">
      <span className="font-mono uppercase tracking-wider">Wireframe</span> ·
      profesor con múltiples secciones · datos mock
    </div>
  );
}

function TopBar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-10">
        <Link href="/dev/teacher-overview" className="flex items-center gap-2">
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
        Universidad Católica de Temuco
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        Hola, Prof. {mockTeacher.shortName}.
      </h1>
      <p className="mt-1 text-sm text-stone-500">
        Vista general de las secciones que dictas este semestre.
      </p>
    </div>
  );
}

function GlobalStats() {
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {mockGlobalStats.map((s) => (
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
  tone?: "warn";
}) {
  const isWarn = tone === "warn";
  return (
    <div
      className={`rounded-xl border p-5 ${
        isWarn ? "border-rose-200 bg-rose-50/60" : "border-stone-200 bg-white"
      }`}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
        {label}
      </p>
      <p
        className={`mt-2 text-3xl font-semibold tracking-tight ${
          isWarn ? "text-rose-700" : "text-stone-900"
        }`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-stone-500">{sub}</p>
    </div>
  );
}

function SectionCard({ section }: { section: Section }) {
  const activePct = Math.round((section.active / section.students) * 100);
  return (
    <Link
      href="/dev/teacher-home"
      className="group flex flex-col rounded-xl border border-stone-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
            {section.code} · {section.semester}
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-stone-900">
            {section.name}
          </h3>
          <p className="mt-0.5 text-sm text-stone-500">{section.section}</p>
        </div>
        {section.alerts > 0 && (
          <span
            className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              section.alerts >= 5
                ? "bg-rose-100 text-rose-700"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {section.alerts} {section.alerts === 1 ? "alerta" : "alertas"}
          </span>
        )}
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>Avance promedio</span>
          <span className="font-mono">
            {section.avgProgress}% <TrendArrow trend={section.trend} />
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-100">
          <div
            className={`h-full rounded-full ${
              section.avgProgress < 40 ? "bg-rose-400" : "bg-amber-400"
            }`}
            style={{ width: `${section.avgProgress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
            Alumnos
          </p>
          <p className="mt-0.5 text-sm font-medium text-stone-900">
            {section.students}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
            Activos · 7 d
          </p>
          <p className="mt-0.5 text-sm font-medium text-stone-900">
            {section.active}
            <span className="ml-1 text-xs font-normal text-stone-500">
              ({activePct}%)
            </span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs">
        <span className="font-mono uppercase tracking-wider text-stone-400">
          abrir sección
        </span>
        <span className="font-medium text-stone-900 transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </div>
    </Link>
  );
}

function TrendArrow({ trend }: { trend: Section["trend"] }) {
  if (trend === "up") return <span className="text-emerald-600">↑</span>;
  if (trend === "down") return <span className="text-rose-600">↓</span>;
  return <span className="text-stone-400">→</span>;
}

function DesignNote() {
  return (
    <aside className="mt-16 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-900">
        Decisión maquetada
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-900">
        ¿Por qué cards y no selector arriba?
      </h2>
      <div className="mt-3 space-y-3 max-w-3xl text-sm leading-relaxed text-stone-700">
        <p>
          De las 3 opciones que habíamos planteado (selector arriba, dashboard
          agregado, lista de cursos primero), elegí{" "}
          <strong>dashboard agregado + cards por sección</strong> por tres
          razones:
        </p>
        <ul className="ml-5 list-disc space-y-1.5 text-stone-700">
          <li>
            Las stats globales arriba responden la pregunta "¿cómo va mi semestre
            en general?" sin tener que abrir cada sección.
          </li>
          <li>
            Las cards de sección hacen visible <em>qué sección necesita
            atención</em> (alertas y % avance) antes de entrar.
          </li>
          <li>
            Un selector arriba (estilo &lt;select&gt;) habría obligado a hacer
            comparaciones manuales abriendo y cerrando — peor UX.
          </li>
        </ul>
        <p className="text-stone-600">
          La{" "}
          <Link href="/dev/teacher-home" className="underline">
            vista de UNA sección
          </Link>{" "}
          se mantiene como destino del drilldown (click en cualquier card).
        </p>
      </div>
    </aside>
  );
}
