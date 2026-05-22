import Link from "next/link";

const links = [
  { href: "/dev", label: "Índice" },
  { href: "/dev/home", label: "Home (alumno)" },
  { href: "/dev/teacher-overview", label: "Profesor (general)" },
  { href: "/dev/teacher-home", label: "Profesor (sección)" },
  { href: "/dev/student-detail", label: "Detalle alumno" },
  { href: "/dev/lesson", label: "Lecciones" },
  { href: "/dev/palettes", label: "Paletas" },
  { href: "/dev/typography", label: "Tipografías" },
];

export default function DevLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-10">
          <Link
            href="/dev"
            className="flex shrink-0 items-center gap-2 font-mono text-xs"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-stone-900 text-[10px] text-stone-50">
              {"{}"}
            </span>
            <span className="hidden font-medium sm:inline">dev playground</span>
          </Link>
          <div className="flex flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap text-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {links.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="shrink-0 rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <Link
            href="/"
            className="hidden shrink-0 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-block"
          >
            ← Login
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
