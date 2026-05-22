import Link from "next/link";

export type BlockType = "theory" | "mcq" | "code";
export type BlockStatus = "done" | "current" | "locked";

export type Block = {
  slug: string;
  href?: string;
  type: BlockType;
  title: string;
  status: BlockStatus;
};

export const lessonContext = {
  course: { code: "PCI1118", name: "Programación I" },
  module: "Fundamentals",
  chapter: "Variables y tipos",
};

export const lessonBlocks: Block[] = [
  {
    slug: "que-es-variable",
    href: "/dev/lesson/theory",
    type: "theory",
    title: "Qué es una variable",
    status: "current",
  },
  {
    slug: "tipos-basicos",
    type: "theory",
    title: "Tipos básicos en Python",
    status: "done",
  },
  {
    slug: "identifica-tipo",
    href: "/dev/lesson/mcq",
    type: "mcq",
    title: "Identifica el tipo correcto",
    status: "current",
  },
  {
    slug: "convertir-str-int",
    href: "/dev/lesson/code",
    type: "code",
    title: "Convertir str a int",
    status: "current",
  },
  {
    slug: "calculadora-imc",
    type: "code",
    title: "Calculadora de IMC",
    status: "locked",
  },
];

const blocksDone = 2;
const blocksTotal = lessonBlocks.length;

export function WireframeBanner({ note }: { note: string }) {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900 sm:px-10">
      <span className="font-mono uppercase tracking-wider">Wireframe</span> ·{" "}
      {note}
    </div>
  );
}

export function LessonShell({
  children,
  currentSlug,
  prev,
  next,
}: {
  children: React.ReactNode;
  currentSlug: string;
  prev?: { href: string; title: string };
  next?: { href: string; title: string };
}) {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <LessonTopBar />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:px-10 lg:py-8">
        <aside className="lg:w-64 lg:shrink-0">
          <BlockSidebar currentSlug={currentSlug} />
        </aside>
        <section className="min-w-0 flex-1">{children}</section>
      </div>

      <LessonFooter prev={prev} next={next} />
    </div>
  );
}

function LessonTopBar() {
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

        <div className="hidden min-w-0 items-center gap-2 text-sm text-stone-500 sm:flex">
          <span>/</span>
          <span>{lessonContext.course.code}</span>
          <span>/</span>
          <span className="truncate text-stone-700">
            {lessonContext.chapter}
          </span>
        </div>

        <Link
          href="/dev/home"
          className="ml-auto rounded-md border border-stone-200 px-2.5 py-1.5 text-xs text-stone-600 hover:bg-stone-100"
        >
          Salir
        </Link>
      </div>
    </header>
  );
}

function BlockSidebar({ currentSlug }: { currentSlug: string }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-3">
      <div className="px-2 pb-3 pt-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
          {lessonContext.chapter}
        </p>
        <p className="mt-1 text-xs text-stone-500">
          {blocksDone} de {blocksTotal} bloques completados
        </p>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-stone-100">
          <div
            className="h-full rounded-full bg-amber-400"
            style={{ width: `${(blocksDone / blocksTotal) * 100}%` }}
          />
        </div>
      </div>

      <ul className="space-y-0.5">
        {lessonBlocks.map((b, i) => (
          <li key={b.slug}>
            <BlockItem block={b} index={i + 1} active={b.slug === currentSlug} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlockItem({
  block,
  index,
  active,
}: {
  block: Block;
  index: number;
  active: boolean;
}) {
  const isLocked = block.status === "locked";
  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    block.href && !isLocked ? (
      <Link href={block.href} className="block">
        {children}
      </Link>
    ) : (
      <div className={isLocked ? "cursor-not-allowed opacity-60" : ""}>
        {children}
      </div>
    );

  return (
    <Wrapper>
      <div
        className={`flex items-center gap-2.5 rounded-md px-2 py-2 text-sm transition-colors ${
          active
            ? "bg-stone-900 text-stone-50"
            : "text-stone-700 hover:bg-stone-100"
        }`}
      >
        <BlockStatusDot status={block.status} active={active} />
        <span
          className={`shrink-0 font-mono text-[10px] ${
            active ? "text-stone-400" : "text-stone-400"
          }`}
        >
          {String(index).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1 truncate">{block.title}</span>
        <BlockTypeMini type={block.type} active={active} />
      </div>
    </Wrapper>
  );
}

function BlockStatusDot({
  status,
  active,
}: {
  status: BlockStatus;
  active: boolean;
}) {
  if (status === "done") {
    return (
      <span
        aria-label="Completado"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white"
      >
        ✓
      </span>
    );
  }
  if (status === "locked") {
    return (
      <span
        aria-label="Bloqueado"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-stone-200 text-[10px] text-stone-400"
      >
        ✕
      </span>
    );
  }
  return (
    <span
      aria-label="En curso"
      className={`inline-block h-4 w-4 shrink-0 rounded-full border-2 ${
        active
          ? "border-amber-400 bg-stone-900"
          : "border-amber-400 bg-amber-100"
      }`}
    />
  );
}

function BlockTypeMini({
  type,
  active,
}: {
  type: BlockType;
  active: boolean;
}) {
  const labels: Record<BlockType, string> = {
    theory: "T",
    mcq: "?",
    code: "</>",
  };
  return (
    <span
      className={`shrink-0 rounded px-1 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
        active
          ? "bg-stone-700 text-stone-300"
          : "bg-stone-100 text-stone-600"
      }`}
    >
      {labels[type]}
    </span>
  );
}

function LessonFooter({
  prev,
  next,
}: {
  prev?: { href: string; title: string };
  next?: { href: string; title: string };
}) {
  return (
    <footer className="sticky bottom-0 border-t border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        {prev ? (
          <Link
            href={prev.href}
            className="group flex items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-stone-100"
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              ← Anterior
            </span>
            <span className="hidden text-sm text-stone-700 sm:inline">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}

        <div className="hidden flex-1 px-4 sm:block">
          <div className="h-1 overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-amber-400"
              style={{ width: `${(blocksDone / blocksTotal) * 100}%` }}
            />
          </div>
        </div>

        {next ? (
          <Link
            href={next.href}
            className="group flex items-center gap-3 rounded-md bg-stone-900 px-4 py-2 text-stone-50 hover:bg-stone-800"
          >
            <span className="hidden text-sm sm:inline">{next.title}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              Siguiente →
            </span>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </footer>
  );
}

export function BlockHeader({
  type,
  title,
  hint,
}: {
  type: BlockType;
  title: string;
  hint?: string;
}) {
  const labels: Record<BlockType, { bg: string; label: string }> = {
    theory: { bg: "bg-stone-100 text-stone-700", label: "Teoría" },
    mcq: { bg: "bg-sky-100 text-sky-700", label: "Alternativa" },
    code: { bg: "bg-amber-100 text-amber-800", label: "Desafío de código" },
  };
  const t = labels[type];
  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${t.bg}`}
        >
          {t.label}
        </span>
        {hint && (
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
            {hint}
          </span>
        )}
      </div>
      <h1 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
        {title}
      </h1>
    </header>
  );
}
