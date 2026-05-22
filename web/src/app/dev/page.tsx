import Link from "next/link";

const cards = [
  {
    href: "/dev/home",
    title: "Home del alumno",
    eyebrow: "Wireframe en construcción",
    description:
      "Dashboard post-login del alumno. Continuar lección, stats, curso, feed de actividad de la sección, próximos hitos.",
    status: "WIP",
  },
  {
    href: "/dev/teacher-overview",
    title: "Profesor — vista general",
    eyebrow: "Wireframe en construcción",
    description:
      "Cuando el profesor dicta varias secciones. Stats globales del semestre y cards por sección con alertas y avance.",
    status: "WIP",
  },
  {
    href: "/dev/teacher-home",
    title: "Profesor — una sección",
    eyebrow: "Wireframe en construcción",
    description:
      "Dashboard de UNA sección. Stats, alertas, lista de alumnos, acciones rápidas. Destino del drilldown desde 'vista general'.",
    status: "WIP",
  },
  {
    href: "/dev/student-detail",
    title: "Detalle de alumno",
    eyebrow: "Wireframe en construcción",
    description:
      "Identidad, timeline, intentos por bloque, IPs y notas privadas. Pieza clave para reemplazar el scraper.",
    status: "WIP",
  },
  {
    href: "/dev/lesson",
    title: "Vista de lección",
    eyebrow: "Wireframe en construcción · 3 sub-vistas",
    description:
      "El corazón del producto. Shell de lección compartida (sidebar con bloques, prev/next) y 3 tipos: teoría, alternativa y desafío de código.",
    status: "WIP",
  },
  {
    href: "/dev/palettes",
    title: "Paletas",
    eyebrow: "Comparativa visual",
    description:
      "4 paletas aplicadas a mini-mocks del panel de branding. Sirvió para elegir la cálida (ámbar + coral).",
    status: "Decidido",
  },
  {
    href: "/dev/typography",
    title: "Tipografías",
    eyebrow: "Comparativa visual",
    description:
      "4 fuentes (Geist, Inter, Space Grotesk, IBM Plex) con specimens y mock aplicado. Sirvió para elegir IBM Plex.",
    status: "Decidido",
  },
];

export default function DevIndex() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <header className="mb-12 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Páginas internas · no son producto
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Design playground
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Espacio para iterar sobre el diseño antes de cablearlo al producto.
            Cada experimento vive en su propia ruta. Cuando una decisión queda
            tomada, se aplica al login real (
            <Link href="/" className="underline underline-offset-4">
              {" "}
              /
            </Link>
            ).
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {c.eyebrow}
                </p>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    c.status === "Decidido"
                      ? "bg-amber-100 text-amber-900"
                      : "bg-stone-100 text-stone-700"
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {c.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {c.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-stone-900 transition-transform group-hover:translate-x-0.5">
                Abrir →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
