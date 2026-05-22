import Link from "next/link";

const mockUser = {
  name: "Miguel",
  avatar: "MG",
  email: "magodoydiaz@uct.cl",
};

const mockOrg = {
  name: "Universidad Católica de Temuco",
  slug: "UCT",
};

const mockCourse = {
  code: "PCI1118",
  name: "Programación I",
  section: "Sección 4",
  teacher: "Prof. Carolina González",
  studentsInSection: 38,
  progress: 40,
};

const mockContinue = {
  module: "Fundamentals",
  chapter: "Variables y tipos",
  lesson: "Casting entre tipos",
  blocksDone: 2,
  blocksTotal: 5,
};

const mockStats = [
  { label: "XP esta semana", value: "320", delta: "+45 vs semana pasada" },
  { label: "Racha", value: "7 días", delta: "Mejor: 12" },
  { label: "Bloques completados", value: "84 / 210", delta: "40% del curso" },
];

const mockActivity: ActivityEvent[] = [
  {
    type: "streak",
    who: "Carolina P.",
    text: "lleva 12 días seguidos de actividad",
    when: "hoy",
  },
  {
    type: "ranking",
    who: "Tú",
    text: "estás en el top 25% de la sección esta semana",
    when: "hoy",
  },
  {
    type: "achievement",
    who: "Sebastián O.",
    text: "completó el capítulo 'Funciones'",
    when: "hace 2 h",
  },
  {
    type: "cohort",
    who: "Sección 4",
    text: "promedia 65% de avance — sobre la media del curso",
    when: "ayer",
  },
  {
    type: "effort",
    who: "Diego M.",
    text: "intentó el desafío 'Fibonacci' 5 veces hasta resolverlo",
    when: "ayer",
  },
];

const mockUpcoming = [
  {
    when: "Mañana, 18:00",
    title: "Evaluación parcial 1",
    course: "PCI1118",
    type: "deadline",
  },
  {
    when: "Vie 23 de mayo",
    title: "Entrega proyecto Fibonacci",
    course: "PCI1118",
    type: "deadline",
  },
  {
    when: "Mié 28 de mayo",
    title: "Quiz capítulo 'Listas'",
    course: "PCI1118",
    type: "quiz",
  },
];

type ActivityEvent = {
  type: "streak" | "achievement" | "cohort" | "ranking" | "effort";
  who: string;
  text: string;
  when: string;
};

export default function DevHomePage() {
  return (
    <main className="bg-stone-50">
      <WireframeBanner />
      <TopBar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <Greeting />
        <ContinueHero />
        <StatsGrid />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-12">
            <CurrentCourseCard />
            <UpcomingSection />
          </div>
          <ActivityFeed />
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
      datos mock · estructura para iterar
    </div>
  );
}

function TopBar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-10">
        <Link href="/dev/home" className="flex items-center gap-2">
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
          <button className="hidden rounded-md px-2.5 py-1.5 text-sm text-stone-600 hover:bg-stone-100 sm:inline">
            Buscar
          </button>
          <button
            aria-label="Notificaciones"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100"
          >
            <BellGlyph />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
          </button>
          <div className="flex items-center gap-2 rounded-md border border-stone-200 px-2 py-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-200 text-xs font-semibold text-amber-900">
              {mockUser.avatar}
            </span>
            <span className="hidden text-sm text-stone-700 sm:inline">
              {mockUser.name}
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
        {mockCourse.code} · {mockCourse.name}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        Hola, {mockUser.name}.
      </h1>
      <p className="mt-1 text-sm text-stone-500">
        Aquí está lo que te falta para hoy.
      </p>
    </div>
  );
}

function ContinueHero() {
  const pct = Math.round(
    (mockContinue.blocksDone / mockContinue.blocksTotal) * 100,
  );
  return (
    <section className="overflow-hidden rounded-2xl bg-stone-950 text-stone-50">
      <div
        className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 30%, rgba(251,191,36,0.20), transparent 50%), radial-gradient(circle at 20% 90%, rgba(251,113,133,0.10), transparent 50%)",
        }}
      >
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300 sm:text-xs">
            Continúa donde quedaste
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {mockContinue.lesson}
          </h2>
          <p className="mt-3 text-sm text-stone-300 sm:text-base">
            {mockCourse.code} · {mockContinue.chapter}
          </p>

          <div className="mt-6 max-w-md">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>
                Bloque {mockContinue.blocksDone} de {mockContinue.blocksTotal}
              </span>
              <span>{pct}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-800">
              <div
                className="h-full rounded-full bg-amber-400"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-md bg-amber-400 px-5 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-300">
              Continuar lección →
            </button>
            <button className="rounded-md border border-stone-700 px-5 py-3 text-sm text-stone-200 transition-colors hover:bg-stone-800">
              Ver curso completo
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          <CodePreview />
        </div>
      </div>
    </section>
  );
}

function CodePreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900/60 font-mono text-xs">
      <div className="flex items-center gap-1.5 border-b border-stone-800 bg-stone-900 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-rose-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 text-[10px] text-stone-500">main.py</span>
      </div>
      <pre className="p-4 text-[11px] leading-relaxed text-stone-300">
        <span className="text-stone-500"># Convierte un str a int</span>
        {"\n"}edad = <span className="text-amber-300">input</span>(
        <span className="text-emerald-300">{`"¿Edad? "`}</span>){"\n"}edad_int ={" "}
        <span className="text-amber-300">int</span>(edad){"\n"}
        <span className="text-amber-300">print</span>(edad_int +{" "}
        <span className="text-rose-300">1</span>)
      </pre>
    </div>
  );
}

function StatsGrid() {
  return (
    <section className="mt-8 grid gap-3 sm:grid-cols-3">
      {mockStats.map((s) => (
        <div
          key={s.label}
          className="rounded-xl border border-stone-200 bg-white p-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
            {s.label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
            {s.value}
          </p>
          <p className="mt-1 text-xs text-stone-500">{s.delta}</p>
        </div>
      ))}
    </section>
  );
}

function CurrentCourseCard() {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-stone-900">
        Tu curso
      </h2>
      <article className="rounded-xl border border-stone-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
              {mockCourse.code} · {mockCourse.section}
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-stone-900">
              {mockCourse.name}
            </h3>
            <p className="mt-0.5 text-sm text-stone-500">
              {mockCourse.teacher} ·{" "}
              <span>{mockCourse.studentsInSection} alumnos</span>
            </p>
          </div>
          <span className="rounded bg-stone-100 px-2 py-1 font-mono text-[10px] text-stone-700">
            {mockCourse.progress}% completado
          </span>
        </div>

        <div className="mt-5">
          <div className="h-1.5 overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-amber-400"
              style={{ width: `${mockCourse.progress}%` }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <MicroStat label="Capítulos" value="4 / 10" />
          <MicroStat label="Tu posición" value="9 de 38" />
          <MicroStat label="Tiempo total" value="6 h 12 m" />
          <MicroStat label="Último intento" value="hoy" />
        </div>
      </article>
    </section>
  );
}

function MicroStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-medium text-stone-900">{value}</p>
    </div>
  );
}

function ActivityFeed() {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          En tu sección
        </h2>
        <Link
          href="#"
          className="text-xs text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline"
        >
          Ver todo
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        <ul>
          {mockActivity.map((e, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 px-4 py-3.5 ${
                i !== 0 ? "border-t border-stone-100" : ""
              }`}
            >
              <ActivityBadge type={e.type} />
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-stone-800">
                  <span className="font-semibold">{e.who}</span> {e.text}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  {e.when}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-stone-500">
        Las menciones a otros alumnos se muestran con iniciales para preservar
        privacidad. Configurable por el docente.
      </p>
    </section>
  );
}

function ActivityBadge({ type }: { type: ActivityEvent["type"] }) {
  const styles: Record<ActivityEvent["type"], { bg: string; label: string }> = {
    streak: { bg: "bg-rose-100 text-rose-700", label: "Racha" },
    achievement: { bg: "bg-amber-100 text-amber-800", label: "Logro" },
    cohort: { bg: "bg-sky-100 text-sky-700", label: "Grupo" },
    ranking: { bg: "bg-emerald-100 text-emerald-700", label: "Top" },
    effort: { bg: "bg-stone-100 text-stone-700", label: "Esfuerzo" },
  };
  const s = styles[type];
  return (
    <span
      className={`inline-flex h-7 shrink-0 items-center rounded-md px-2 font-mono text-[10px] uppercase tracking-wider ${s.bg}`}
    >
      {s.label}
    </span>
  );
}

function UpcomingSection() {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-stone-900">
        Próximos hitos
      </h2>
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        <ul>
          {mockUpcoming.map((u, i) => (
            <li
              key={u.title}
              className={`flex items-center gap-4 px-5 py-4 ${
                i !== 0 ? "border-t border-stone-100" : ""
              }`}
            >
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] uppercase ${
                  u.type === "deadline"
                    ? "bg-rose-50 text-rose-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {u.type === "deadline" ? "DDL" : "Quiz"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-stone-900">{u.title}</p>
                <p className="text-xs text-stone-500">{u.course}</p>
              </div>
              <span className="shrink-0 text-xs text-stone-500">{u.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IterationIdeas() {
  const ideas = [
    {
      label: "Estados vacíos",
      detail:
        "Cuando recién te inscribes y no hay 'continuar' ni racha. Onboarding suave vs CTA grande.",
    },
    {
      label: "Detalle de notificaciones",
      detail:
        "Click en la campana → dropdown con últimas 5, o página dedicada /notificaciones con histórico.",
    },
    {
      label: "Política de privacidad del feed",
      detail:
        "Mostrar nombre completo, sólo iniciales, anonimato total. Decisión del docente por sección.",
    },
  ];

  return (
    <section className="mt-16 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-900">
        Ideas para iterar contigo
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-900">
        ¿Qué más debería tener este home?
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
