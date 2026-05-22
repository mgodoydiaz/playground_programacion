import Link from "next/link";

const types = [
  {
    href: "/dev/lesson/theory",
    title: "Teoría",
    badge: "T",
    badgeClass: "bg-stone-100 text-stone-700",
    description:
      "Bloque expositivo: texto en markdown + ejemplos de código no editables. El alumno lee, opcionalmente copia el ejemplo, y avanza.",
    designKey:
      "Cómo destacar el código de ejemplo sin que compita con el editor real (que aparece en bloques de tipo código).",
  },
  {
    href: "/dev/lesson/mcq",
    title: "Alternativa",
    badge: "?",
    badgeClass: "bg-sky-100 text-sky-700",
    description:
      "Pregunta con N opciones, una correcta. Después de responder, feedback inmediato con la explicación de por qué la opción correcta es la correcta.",
    designKey:
      "Estados visuales: pre-respuesta, post-correcta, post-incorrecta. Y qué tan agresivo es el feedback visual (rojo intenso vs neutro).",
  },
  {
    href: "/dev/lesson/code",
    title: "Desafío de código",
    badge: "</>",
    badgeClass: "bg-amber-100 text-amber-800",
    description:
      "Las 3 ventanas: enunciado, editor de código (Monaco) y terminal con tests. El corazón del producto. Reemplaza a coddy.",
    designKey:
      "Layout. Cómo distribuir 3 áreas (texto + editor + terminal) sin que ninguna ahogue a las otras. Mobile = pesadilla, lo cubrimos con tabs.",
  },
];

export default function LessonIndex() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <header className="mb-12 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Vista de lección · el corazón del producto
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            3 tipos de bloque
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Una lección es una secuencia de bloques. Cada bloque tiene UI
            distinta según su tipo. Los 3 wireframes comparten una shell común:
            top bar minimal, sidebar de bloques a la izquierda y footer con
            prev/next y barra de progreso.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-3">
          {types.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg font-mono text-sm font-semibold ${t.badgeClass}`}
                >
                  {t.badge}
                </span>
                <h3 className="text-xl font-semibold tracking-tight">
                  {t.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t.description}
              </p>
              <div className="mt-4 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
                  Decisión clave
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-700">
                  {t.designKey}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-stone-900 transition-transform group-hover:translate-x-0.5">
                Abrir wireframe →
              </span>
            </Link>
          ))}
        </div>

        <DesignNote />
      </div>
    </main>
  );
}

function DesignNote() {
  return (
    <aside className="mt-16 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-900">
        Por qué 3 wireframes y no uno
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-900">
        Patrón &quot;tipo de bloque polimórfico&quot;
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-stone-700">
        <p>
          En la DB cada <code className="font-mono text-xs">block</code> tiene
          un campo <code className="font-mono text-xs">type</code> y un{" "}
          <code className="font-mono text-xs">payload_json</code> que cambia
          según el tipo (ver{" "}
          <Link href="/" className="underline">
            PLAN.md §4
          </Link>
          ). En frontend, eso se traduce en un único componente raíz que mira
          el tipo y monta el sub-componente correcto:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-stone-900 p-4 font-mono text-[11px] leading-relaxed text-stone-100">
          {`// Pseudocódigo del runtime real
switch (block.type) {
  case "theory": return <TheoryBlock payload={...} />;
  case "mcq":    return <McqBlock    payload={...} />;
  case "code":   return <CodeBlock   payload={...} />;
}`}
        </pre>
        <p>
          Por eso cada tipo vive en su propia ruta de wireframe — para iterar
          sobre la UI específica sin contaminar a los otros. Cuando armemos el
          runtime real, las 3 vistas viven detrás de la misma ruta dinámica{" "}
          <code className="font-mono text-xs">/lessons/[id]/blocks/[id]</code>{" "}
          y el tipo determina qué se renderiza.
        </p>
      </div>
    </aside>
  );
}
