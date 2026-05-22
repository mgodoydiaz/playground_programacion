import {
  BlockHeader,
  LessonShell,
  WireframeBanner,
} from "../_components/lesson-shell";

type OptionState = "idle" | "selected-correct" | "selected-wrong" | "correct" | "dimmed";

type Option = {
  letter: string;
  text: string;
  state: OptionState;
};

const options: Option[] = [
  { letter: "A", text: '"42"', state: "dimmed" },
  { letter: "B", text: "42.0", state: "correct" },
  { letter: "C", text: "42", state: "selected-wrong" },
  { letter: "D", text: "True", state: "dimmed" },
];

export default function LessonMcqPage() {
  return (
    <>
      <WireframeBanner note="bloque tipo ALTERNATIVA · estado post-respuesta-incorrecta" />
      <LessonShell
        currentSlug="identifica-tipo"
        prev={{ href: "/dev/lesson/theory", title: "Qué es una variable" }}
        next={{ href: "/dev/lesson/code", title: "Convertir str a int" }}
      >
        <BlockHeader
          type="mcq"
          title="¿Qué valor tiene tipo float en Python?"
          hint="Bloque 3 de 5 · 1 punto"
        />

        <article>
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-stone-800">
            Recuerda lo que vimos en el bloque anterior: <strong>float</strong>{" "}
            es el tipo numérico con decimales. Si el valor no tiene punto
            decimal, no es float aunque represente un número.
          </p>

          <ul className="space-y-3">
            {options.map((o) => (
              <li key={o.letter}>
                <OptionButton option={o} />
              </li>
            ))}
          </ul>

          <FeedbackPanel />

          <StatesReference />
        </article>
      </LessonShell>
    </>
  );
}

function OptionButton({ option }: { option: Option }) {
  const style = stateStyles[option.state];
  const Icon = () => {
    if (
      option.state === "correct" ||
      option.state === "selected-correct"
    ) {
      return <CheckGlyph />;
    }
    if (option.state === "selected-wrong") return <CrossGlyph />;
    return null;
  };

  return (
    <button
      type="button"
      disabled={option.state !== "idle"}
      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${style.box}`}
    >
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-semibold ${style.letter}`}
      >
        {option.letter}
      </span>
      <span className={`flex-1 font-mono text-sm ${style.text}`}>
        {option.text}
      </span>
      <Icon />
    </button>
  );
}

const stateStyles: Record<
  OptionState,
  { box: string; letter: string; text: string }
> = {
  idle: {
    box: "border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50",
    letter: "bg-stone-100 text-stone-700",
    text: "text-stone-900",
  },
  "selected-correct": {
    box: "border-emerald-400 bg-emerald-50 cursor-default",
    letter: "bg-emerald-500 text-white",
    text: "text-emerald-900 font-semibold",
  },
  "selected-wrong": {
    box: "border-rose-400 bg-rose-50 cursor-default",
    letter: "bg-rose-500 text-white",
    text: "text-rose-900 font-semibold",
  },
  correct: {
    box: "border-emerald-300 bg-emerald-50/60 cursor-default",
    letter: "bg-emerald-500 text-white",
    text: "text-emerald-900",
  },
  dimmed: {
    box: "border-stone-200 bg-white opacity-50 cursor-default",
    letter: "bg-stone-100 text-stone-500",
    text: "text-stone-500",
  },
};

function CheckGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-emerald-600"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CrossGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-rose-600"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function FeedbackPanel() {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-rose-200 bg-rose-50/60">
      <div className="flex items-center gap-3 border-b border-rose-200 bg-rose-100/60 px-5 py-3">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-xs text-white">
          ✕
        </span>
        <p className="text-sm font-semibold text-rose-900">
          No es correcto. La respuesta es{" "}
          <span className="font-mono">42.0</span>.
        </p>
      </div>
      <div className="p-5">
        <p className="text-sm leading-relaxed text-stone-800">
          <code className="font-mono">42</code> es un entero (
          <code className="font-mono">int</code>), no un float. Para que un
          número sea de tipo <code className="font-mono">float</code> debe
          tener punto decimal, aunque la parte decimal sea cero. Por eso{" "}
          <code className="font-mono">42.0</code> es float pero{" "}
          <code className="font-mono">42</code> es int.
        </p>
        <div className="mt-4 rounded-lg bg-white p-3 font-mono text-[12px]">
          <p className="text-stone-500">
            <span className="text-stone-400"># Comprobá en tu cabeza:</span>
          </p>
          <p className="mt-1 text-stone-800">
            type(42){" "}
            <span className="text-stone-500">→ {`<class 'int'>`}</span>
          </p>
          <p className="text-stone-800">
            type(42.0){" "}
            <span className="text-stone-500">→ {`<class 'float'>`}</span>
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="rounded-md bg-stone-900 px-4 py-2 text-sm font-semibold text-stone-50 hover:bg-stone-800">
            Continuar →
          </button>
          <button className="rounded-md border border-stone-200 px-4 py-2 text-sm text-stone-700 hover:bg-stone-100">
            Volver al bloque de teoría
          </button>
        </div>
      </div>
    </div>
  );
}

function StatesReference() {
  return (
    <aside className="mt-10 rounded-xl border border-dashed border-stone-300 bg-stone-50 p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
        Estados de este bloque
      </p>
      <p className="mt-1 text-xs text-stone-600">
        El componente tiene 3 estados visuales que vamos a definir formalmente
        cuando lo programemos:
      </p>
      <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-stone-700 sm:grid-cols-3">
        <li className="rounded-md border border-stone-200 bg-white p-3">
          <p className="font-semibold text-stone-900">Pre-respuesta</p>
          <p className="mt-1 text-stone-600">
            Las 4 opciones &quot;idle&quot;, ninguna seleccionada. Hover sutil.
          </p>
        </li>
        <li className="rounded-md border border-emerald-200 bg-emerald-50/60 p-3">
          <p className="font-semibold text-emerald-900">Post — correcta</p>
          <p className="mt-1 text-stone-600">
            La elegida en verde, las otras dimmed. Feedback corto.
          </p>
        </li>
        <li className="rounded-md border border-rose-200 bg-rose-50/60 p-3">
          <p className="font-semibold text-rose-900">
            Post — incorrecta (este wireframe)
          </p>
          <p className="mt-1 text-stone-600">
            La elegida en rojo, la correcta en verde, feedback explicativo.
          </p>
        </li>
      </ul>
    </aside>
  );
}
