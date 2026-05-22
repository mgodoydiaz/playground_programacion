import {
  BlockHeader,
  LessonShell,
  WireframeBanner,
} from "../_components/lesson-shell";

export default function LessonTheoryPage() {
  return (
    <>
      <WireframeBanner note="bloque tipo TEORÍA · datos mock" />
      <LessonShell
        currentSlug="que-es-variable"
        next={{ href: "/dev/lesson/mcq", title: "Identifica el tipo" }}
      >
        <BlockHeader
          type="theory"
          title="Qué es una variable"
          hint="Bloque 1 de 5 · ~5 min"
        />

        <article className="prose-stone max-w-none text-stone-800">
          <p className="text-base leading-relaxed">
            Una <strong>variable</strong> es un nombre que le damos a un valor
            que queremos guardar en memoria para usarlo después. Piénsalo como
            una etiqueta pegada a una caja: la etiqueta es el nombre, la caja
            contiene el valor.
          </p>

          <Callout tone="info" title="Idea clave">
            En Python no necesitas declarar el tipo de la variable. Solo le
            asignas un valor con <code className="font-mono">=</code> y Python
            infiere el tipo por el valor.
          </Callout>

          <h2 className="mt-8 text-lg font-semibold tracking-tight text-stone-900">
            Cómo se declara
          </h2>
          <p className="mt-2 leading-relaxed">
            En Python, una variable se crea con un{" "}
            <em>nombre, un signo igual, y un valor</em>:
          </p>

          <CodeSample
            language="python"
            label="Ejemplo · variables básicas"
            code={[
              { text: "edad ", token: "var" },
              { text: "= ", token: "op" },
              { text: "20", token: "num" },
              { text: "\nnombre ", token: "var" },
              { text: "= ", token: "op" },
              { text: '"Miguel"', token: "str" },
              { text: "\nes_estudiante ", token: "var" },
              { text: "= ", token: "op" },
              { text: "True", token: "bool" },
              { text: "\n\n", token: "text" },
              { text: "print", token: "fn" },
              { text: "(edad, nombre, es_estudiante)", token: "text" },
            ]}
          />

          <p className="mt-6 leading-relaxed">
            En este ejemplo creamos tres variables: una entera, una de texto y
            una booleana. Python detecta el tipo automáticamente según el valor
            que asignas.
          </p>

          <h2 className="mt-8 text-lg font-semibold tracking-tight text-stone-900">
            Reglas para los nombres
          </h2>
          <ul className="ml-5 mt-2 list-disc space-y-1.5 leading-relaxed text-stone-700">
            <li>
              Pueden contener letras, números y guiones bajos (
              <code className="font-mono">_</code>).
            </li>
            <li>No pueden empezar con un número.</li>
            <li>
              Distinguen mayúsculas y minúsculas — <code>edad</code> y{" "}
              <code>Edad</code> son variables distintas.
            </li>
            <li>
              No pueden ser palabras reservadas del lenguaje (
              <code>if</code>, <code>for</code>, <code>True</code>, etc.).
            </li>
          </ul>

          <Callout tone="warn" title="Cuidado">
            <code className="font-mono">x</code> y{" "}
            <code className="font-mono">temp</code> son nombres válidos pero
            inútiles. Usa nombres descriptivos:{" "}
            <code className="font-mono">edad_alumno</code>,{" "}
            <code className="font-mono">nota_final</code>. Tu yo del futuro te
            lo va a agradecer.
          </Callout>
        </article>

        <FinishedSection />
      </LessonShell>
    </>
  );
}

function Callout({
  tone,
  title,
  children,
}: {
  tone: "info" | "warn";
  title: string;
  children: React.ReactNode;
}) {
  const styles = {
    info: {
      box: "border-sky-200 bg-sky-50",
      tag: "bg-sky-200 text-sky-900",
    },
    warn: {
      box: "border-amber-200 bg-amber-50",
      tag: "bg-amber-200 text-amber-900",
    },
  }[tone];
  return (
    <div
      className={`mt-6 not-prose rounded-xl border p-4 sm:p-5 ${styles.box}`}
    >
      <p
        className={`inline-block rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${styles.tag}`}
      >
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-stone-800">{children}</p>
    </div>
  );
}

type Token = "var" | "op" | "num" | "str" | "bool" | "fn" | "text";

function CodeSample({
  language,
  label,
  code,
}: {
  language: string;
  label: string;
  code: { text: string; token: Token }[];
}) {
  const colorFor: Record<Token, string> = {
    var: "text-stone-100",
    op: "text-rose-300",
    num: "text-rose-300",
    str: "text-emerald-300",
    bool: "text-amber-300",
    fn: "text-amber-300",
    text: "text-stone-300",
  };
  return (
    <div className="not-prose mt-4 overflow-hidden rounded-xl border border-stone-800 bg-stone-950">
      <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900 px-4 py-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-400">
          {label}
        </p>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-stone-500">
            {language}
          </span>
          <button
            type="button"
            className="rounded border border-stone-700 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-300 hover:bg-stone-800"
          >
            Copiar
          </button>
        </div>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono">
          {code.map((c, i) => (
            <span key={i} className={colorFor[c.token]}>
              {c.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function FinishedSection() {
  return (
    <div className="mt-10 rounded-xl border border-stone-200 bg-white p-5">
      <p className="text-sm text-stone-700">
        ¿Listo? Marca el bloque como leído y pasamos a la siguiente parte.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button className="rounded-md bg-stone-900 px-4 py-2 text-sm font-semibold text-stone-50 hover:bg-stone-800">
          Marcar como leído →
        </button>
        <button className="rounded-md border border-stone-200 px-4 py-2 text-sm text-stone-700 hover:bg-stone-100">
          Volver a leer
        </button>
      </div>
    </div>
  );
}
