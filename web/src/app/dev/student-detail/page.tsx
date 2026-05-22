import Link from "next/link";

const mockTeacher = { shortName: "Carolina", avatar: "CG" };
const mockOrg = { slug: "UCT" };

const mockStudent = {
  initials: "DM",
  name: "Diego Muñoz Salas",
  email: "diego.munoz@uct.cl",
  rut: "20.123.456-7",
  section: "Sección 4",
  course: "PCI1118 — Programación I",
  status: "stale" as const,
  enrolledAt: "12 de marzo 2026",
  progress: 14,
  positionInSection: "34 de 38",
  totalTime: "2 h 18 min",
  streak: 0,
  longestStreak: 5,
  xp: 95,
  blocksDone: 12,
  blocksTotal: 84,
};

type ActivityEvent = {
  kind: "completed" | "attempt" | "started" | "failed" | "login" | "comment";
  text: string;
  context?: string;
  when: string;
  date: string;
};

const mockTimeline: ActivityEvent[] = [
  {
    kind: "login",
    text: "Última conexión",
    context: "190.45.12.87 · Chrome 140 / Windows",
    when: "11 de mayo, 22:14",
    date: "hace 9 días",
  },
  {
    kind: "failed",
    text: "Intentó desafío 'Calculadora de IMC'",
    context: "tests fallidos · 3er intento",
    when: "11 de mayo, 22:01",
    date: "hace 9 días",
  },
  {
    kind: "attempt",
    text: "Intentó desafío 'Calculadora de IMC'",
    context: "2do intento · timeout",
    when: "11 de mayo, 21:48",
    date: "hace 9 días",
  },
  {
    kind: "attempt",
    text: "Intentó desafío 'Calculadora de IMC'",
    context: "1er intento · sintaxis inválida",
    when: "11 de mayo, 21:34",
    date: "hace 9 días",
  },
  {
    kind: "completed",
    text: "Completó alternativa 'Operadores aritméticos'",
    when: "11 de mayo, 21:20",
    date: "hace 9 días",
  },
  {
    kind: "started",
    text: "Comenzó capítulo 'Operadores'",
    when: "11 de mayo, 21:05",
    date: "hace 9 días",
  },
  {
    kind: "comment",
    text: "Prof. Carolina dejó un comentario",
    context: "'Diego, recuerda que cualquier duda puedes consultarme en el foro.'",
    when: "8 de abril, 11:30",
    date: "hace 1 mes",
  },
];

type BlockAttempt = {
  block: string;
  type: "theory" | "mcq" | "code";
  attempts: number;
  lastAttempt: string;
  timeSpent: string;
  status: "done" | "failing" | "open";
};

const mockBlocks: BlockAttempt[] = [
  {
    block: "Calculadora de IMC",
    type: "code",
    attempts: 3,
    lastAttempt: "11 de mayo",
    timeSpent: "47 min",
    status: "failing",
  },
  {
    block: "Operadores aritméticos",
    type: "mcq",
    attempts: 1,
    lastAttempt: "11 de mayo",
    timeSpent: "4 min",
    status: "done",
  },
  {
    block: "¿Qué es un tipo?",
    type: "theory",
    attempts: 1,
    lastAttempt: "10 de mayo",
    timeSpent: "8 min",
    status: "done",
  },
  {
    block: "Convertir tipos",
    type: "code",
    attempts: 5,
    lastAttempt: "9 de mayo",
    timeSpent: "1 h 12 min",
    status: "done",
  },
  {
    block: "Suma básica",
    type: "code",
    attempts: 2,
    lastAttempt: "8 de mayo",
    timeSpent: "12 min",
    status: "done",
  },
];

type Connection = {
  when: string;
  ip: string;
  device: string;
  flag?: string;
};

const mockConnections: Connection[] = [
  {
    when: "11 may, 22:14",
    ip: "190.45.12.87",
    device: "Chrome 140 / Windows",
  },
  {
    when: "11 may, 21:05",
    ip: "190.45.12.87",
    device: "Chrome 140 / Windows",
  },
  { when: "10 may, 18:33", ip: "190.45.12.87", device: "Chrome 140 / Windows" },
  {
    when: "9 may, 09:11",
    ip: "200.91.44.18",
    device: "Safari 18 / iOS",
    flag: "IP distinta",
  },
  { when: "8 may, 23:02", ip: "190.45.12.87", device: "Chrome 140 / Windows" },
];

export default function DevStudentDetailPage() {
  return (
    <main className="bg-stone-50">
      <WireframeBanner />
      <TopBar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <Breadcrumb />
        <StudentHeader />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-12">
            <Timeline />
            <BlocksTable />
          </div>

          <div className="space-y-8">
            <Identity />
            <ConnectionsCard />
            <NotesCard />
          </div>
        </div>

        <PrivacyNote />
      </div>
    </main>
  );
}

function WireframeBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900 sm:px-10">
      <span className="font-mono uppercase tracking-wider">Wireframe</span> ·
      detalle de alumno · reemplaza el scraper · datos mock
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
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden rounded-md bg-amber-100 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-900 sm:inline">
            Profesor
          </span>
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

function Breadcrumb() {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
      <Link
        href="/dev/teacher-overview"
        className="hover:text-stone-900 hover:underline"
      >
        {mockOrg.slug}
      </Link>
      <span>/</span>
      <Link
        href="/dev/teacher-home"
        className="hover:text-stone-900 hover:underline"
      >
        PCI1118
      </Link>
      <span>/</span>
      <Link
        href="/dev/teacher-home"
        className="hover:text-stone-900 hover:underline"
      >
        {mockStudent.section}
      </Link>
      <span>/</span>
      <span className="font-medium text-stone-900">{mockStudent.name}</span>
    </nav>
  );
}

function StudentHeader() {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start gap-5">
        <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-stone-100 text-lg font-semibold text-stone-700">
          {mockStudent.initials}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              {mockStudent.name}
            </h1>
            <span className="rounded bg-rose-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-rose-700">
              Inactivo · 9 días
            </span>
          </div>
          <p className="mt-1 text-sm text-stone-500">
            {mockStudent.email} ·{" "}
            <span className="font-mono">{mockStudent.rut}</span>
          </p>
          <p className="mt-1 text-sm text-stone-500">
            {mockStudent.course} · {mockStudent.section} · matriculado el{" "}
            {mockStudent.enrolledAt}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50 hover:bg-stone-800">
            Dejar comentario
          </button>
          <button className="rounded-md border border-stone-200 px-4 py-2 text-sm text-stone-700 hover:bg-stone-100">
            Enviar mensaje
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 border-t border-stone-100 pt-6 sm:grid-cols-5">
        <KeyStat
          label="Avance"
          value={`${mockStudent.progress}%`}
          sub={`${mockStudent.blocksDone}/${mockStudent.blocksTotal} bloques`}
        />
        <KeyStat
          label="Posición"
          value={mockStudent.positionInSection}
          sub="en la sección"
        />
        <KeyStat
          label="Tiempo total"
          value={mockStudent.totalTime}
          sub="acumulado"
        />
        <KeyStat
          label="Racha actual"
          value={`${mockStudent.streak} días`}
          sub={`Mejor: ${mockStudent.longestStreak}`}
        />
        <KeyStat label="XP" value={String(mockStudent.xp)} sub="gana al avanzar" />
      </div>
    </section>
  );
}

function KeyStat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold tracking-tight text-stone-900">
        {value}
      </p>
      <p className="mt-0.5 text-[11px] text-stone-500">{sub}</p>
    </div>
  );
}

function Timeline() {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Timeline de actividad
        </h2>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <button className="rounded-md border border-stone-200 px-2 py-1 hover:bg-stone-100">
            Filtrar
          </button>
          <button className="rounded-md border border-stone-200 px-2 py-1 hover:bg-stone-100">
            Exportar CSV
          </button>
        </div>
      </div>
      <ol className="relative space-y-0">
        {mockTimeline.map((e, i) => (
          <li
            key={i}
            className="relative flex gap-4 pl-8 pb-6 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full border-2 border-white ring-2 ${
                ringFor(e.kind)
              }`}
            />
            {i !== mockTimeline.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[7px] top-6 h-[calc(100%-12px)] w-0.5 bg-stone-200"
              />
            )}
            <div className="flex-1 rounded-lg border border-stone-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <EventBadge kind={e.kind} />
                  <p className="text-sm font-medium text-stone-900">{e.text}</p>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  {e.date}
                </p>
              </div>
              {e.context && (
                <p className="mt-1.5 text-xs text-stone-600">{e.context}</p>
              )}
              <p className="mt-1 text-[11px] text-stone-400">{e.when}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ringFor(kind: ActivityEvent["kind"]) {
  return {
    completed: "bg-emerald-500 ring-emerald-200",
    attempt: "bg-amber-500 ring-amber-200",
    started: "bg-stone-400 ring-stone-200",
    failed: "bg-rose-500 ring-rose-200",
    login: "bg-sky-500 ring-sky-200",
    comment: "bg-violet-500 ring-violet-200",
  }[kind];
}

function EventBadge({ kind }: { kind: ActivityEvent["kind"] }) {
  const map: Record<ActivityEvent["kind"], { bg: string; label: string }> = {
    completed: { bg: "bg-emerald-100 text-emerald-700", label: "Completó" },
    attempt: { bg: "bg-amber-100 text-amber-800", label: "Intento" },
    started: { bg: "bg-stone-100 text-stone-700", label: "Inició" },
    failed: { bg: "bg-rose-100 text-rose-700", label: "Falló" },
    login: { bg: "bg-sky-100 text-sky-700", label: "Login" },
    comment: { bg: "bg-violet-100 text-violet-700", label: "Comentario" },
  };
  const s = map[kind];
  return (
    <span
      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${s.bg}`}
    >
      {s.label}
    </span>
  );
}

function BlocksTable() {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Intentos por bloque
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
          últimos 5 · {mockStudent.blocksDone}/{mockStudent.blocksTotal} totales
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        <ul>
          {mockBlocks.map((b, i) => (
            <li
              key={b.block}
              className={`flex flex-wrap items-center gap-3 px-4 py-3.5 ${
                i !== 0 ? "border-t border-stone-100" : ""
              }`}
            >
              <BlockTypeBadge type={b.type} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-stone-900">{b.block}</p>
                <p className="mt-0.5 text-[11px] text-stone-500">
                  {b.attempts} intento{b.attempts === 1 ? "" : "s"} · último el{" "}
                  {b.lastAttempt} · {b.timeSpent}
                </p>
              </div>
              <BlockStatus status={b.status} />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-2 text-[11px] text-stone-500">
        Click en un bloque para ver el código entregado en cada intento.
      </p>
    </section>
  );
}

function BlockTypeBadge({ type }: { type: BlockAttempt["type"] }) {
  const map = {
    theory: { bg: "bg-stone-100 text-stone-700", label: "Teoría" },
    mcq: { bg: "bg-sky-100 text-sky-700", label: "MCQ" },
    code: { bg: "bg-amber-100 text-amber-800", label: "Código" },
  };
  const s = map[type];
  return (
    <span
      className={`shrink-0 rounded px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${s.bg}`}
    >
      {s.label}
    </span>
  );
}

function BlockStatus({ status }: { status: BlockAttempt["status"] }) {
  const map = {
    done: { bg: "bg-emerald-100 text-emerald-700", label: "Resuelto" },
    failing: { bg: "bg-rose-100 text-rose-700", label: "Fallando" },
    open: { bg: "bg-stone-100 text-stone-700", label: "Abierto" },
  };
  const s = map[status];
  return (
    <span
      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${s.bg}`}
    >
      {s.label}
    </span>
  );
}

function Identity() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold tracking-tight text-stone-900">
        Identidad académica
      </h2>
      <div className="space-y-2 rounded-xl border border-stone-200 bg-white p-5 text-sm">
        <IdentityRow label="Email" value={mockStudent.email} />
        <IdentityRow label="RUT" value={mockStudent.rut} mono />
        <IdentityRow label="Sección" value={mockStudent.section} />
        <IdentityRow label="Matriculado" value={mockStudent.enrolledAt} />
      </div>
    </section>
  );
}

function IdentityRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
        {label}
      </span>
      <span className={`text-stone-900 ${mono ? "font-mono text-xs" : ""}`}>
        {value}
      </span>
    </div>
  );
}

function ConnectionsCard() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <h2 className="text-sm font-semibold tracking-tight text-stone-900">
          Conexiones recientes
        </h2>
        <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-rose-700">
          Privado
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        <ul>
          {mockConnections.map((c, i) => (
            <li
              key={i}
              className={`px-4 py-2.5 text-xs ${
                i !== 0 ? "border-t border-stone-100" : ""
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[11px] text-stone-700">
                  {c.ip}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  {c.when}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-stone-500">{c.device}</p>
              {c.flag && (
                <p className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-900">
                  ⚠ {c.flag}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-stone-500">
        Útil para detectar uso compartido de cuenta. Solo visible para el
        docente.
      </p>
    </section>
  );
}

function NotesCard() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold tracking-tight text-stone-900">
        Notas privadas del docente
      </h2>
      <div className="rounded-xl border border-stone-200 bg-white p-5">
        <ul className="space-y-3 text-sm">
          <li className="border-l-2 border-amber-300 pl-3">
            <p className="text-stone-800">
              Diego me consultó el 8/abr por dificultades con operadores.
              Acordamos que iba a venir a tutoría — nunca llegó.
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-stone-400">
              Prof. Carolina · 9 de abril
            </p>
          </li>
        </ul>
        <button className="mt-4 w-full rounded-md border border-dashed border-stone-300 px-3 py-2 text-xs text-stone-600 hover:bg-stone-50">
          + Agregar nota
        </button>
      </div>
    </section>
  );
}

function PrivacyNote() {
  return (
    <aside className="mt-16 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-900">
        Privacidad y tracking
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-900">
        Decisiones que debemos cerrar antes de producción
      </h2>
      <div className="mt-3 space-y-3 max-w-3xl text-sm leading-relaxed text-stone-700">
        <p>
          Esta página muestra datos sensibles (IP, RUT, dispositivo). Para que
          sea legal en Chile (Ley 19.628 + nuevas obligaciones) hay 3
          decisiones pendientes:
        </p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>
            <strong>Disclosure en términos:</strong> hay que decirle al alumno
            que registramos su IP y dispositivo. Sin esto, no podemos
            almacenarlo.
          </li>
          <li>
            <strong>Política de retención:</strong> ¿guardamos IP por 6 meses?
            ¿1 año? ¿la hasheamos después de cierto tiempo?
          </li>
          <li>
            <strong>RUT visible vs hasheado:</strong> el RUT solo debería
            mostrarse si es necesario para cruzar con Blackboard. Si no, fuera.
          </li>
        </ul>
        <p className="text-stone-600">
          Está anotado en{" "}
          <Link href="/" className="underline">
            ideas_secundarias.md
          </Link>{" "}
          como bloqueante para v1.
        </p>
      </div>
    </aside>
  );
}
