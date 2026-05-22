import {
  BlockHeader,
  LessonShell,
  WireframeBanner,
} from "../_components/lesson-shell";

export default function LessonCodePage() {
  return (
    <>
      <WireframeBanner note="bloque tipo CÓDIGO · 3 paneles · datos mock" />
      <LessonShell
        currentSlug="convertir-str-int"
        prev={{ href: "/dev/lesson/mcq", title: "Identifica el tipo" }}
      >
        <BlockHeader
          type="code"
          title="Convertir un string a entero"
          hint="Bloque 4 de 5 · 3 puntos · ~15 min"
        />

        <MobileTabs />

        <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
          <StatementPanel />
          <div className="grid gap-4">
            <EditorPanel />
            <TerminalPanel />
          </div>
        </div>

        <ActionsRow />

        <LayoutNotes />
      </LessonShell>
    </>
  );
}

function MobileTabs() {
  const tabs = [
    { label: "Enunciado", active: false },
    { label: "Código", active: true },
    { label: "Terminal", active: false },
  ];
  return (
    <div className="mb-4 flex items-center gap-1 rounded-lg border border-stone-200 bg-white p-1 text-xs lg:hidden">
      {tabs.map((t) => (
        <button
          key={t.label}
          className={`flex-1 rounded-md px-3 py-2 transition-colors ${
            t.active
              ? "bg-stone-900 text-stone-50"
              : "text-stone-600 hover:bg-stone-100"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function StatementPanel() {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white">
      <PanelHeader title="Enunciado" subtitle="¿Qué tienes que hacer?" />
      <div className="space-y-4 p-5 text-sm text-stone-800">
        <p className="leading-relaxed">
          Pide al usuario que escriba su edad usando{" "}
          <code className="font-mono text-xs">input()</code>. Luego{" "}
          <strong>convierte</strong> ese valor a entero y muestra cuántos años
          tendrá <em>el próximo año</em>.
        </p>

        <div className="rounded-lg border border-stone-200 bg-stone-50 p-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
            Ejemplo
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-mono text-xs text-stone-700">
            {`Entrada:  20
Salida:   21`}
          </pre>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
            Pistas
          </p>
          <ul className="mt-2 ml-5 list-disc space-y-1.5 text-xs leading-relaxed text-stone-700">
            <li>
              <code className="font-mono">input()</code> siempre devuelve un{" "}
              <code className="font-mono">str</code>.
            </li>
            <li>
              Convierte con <code className="font-mono">int(...)</code> antes
              de sumar.
            </li>
            <li>
              <span className="text-stone-500">
                Bonus: ¿qué pasa si el usuario escribe &quot;veinte&quot; en
                vez de un número?
              </span>
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}

function EditorPanel() {
  const lines = [
    {
      n: 1,
      tokens: [
        { t: "var", s: "edad" },
        { t: "op", s: " = " },
        { t: "fn", s: "input" },
        { t: "punct", s: "(" },
        { t: "str", s: '"¿Tu edad? "' },
        { t: "punct", s: ")" },
      ],
    },
    {
      n: 2,
      tokens: [
        { t: "var", s: "edad_int" },
        { t: "op", s: " = " },
        { t: "fn", s: "int" },
        { t: "punct", s: "(" },
        { t: "var", s: "edad" },
        { t: "punct", s: ")" },
      ],
    },
    {
      n: 3,
      tokens: [
        { t: "fn", s: "print" },
        { t: "punct", s: "(" },
        { t: "var", s: "edad_int" },
        { t: "op", s: " + " },
        { t: "num", s: "1" },
        { t: "punct", s: ")" },
      ],
    },
  ];
  const colorFor: Record<string, string> = {
    var: "text-stone-100",
    op: "text-rose-300",
    num: "text-rose-300",
    str: "text-emerald-300",
    fn: "text-amber-300",
    punct: "text-stone-400",
  };
  return (
    <article className="overflow-hidden rounded-xl border border-stone-800 bg-stone-950">
      <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-400">
            main.py
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-stone-500">Python 3.12</span>
          <button
            type="button"
            className="rounded border border-stone-700 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-300 hover:bg-stone-800"
          >
            Reiniciar
          </button>
          <button
            type="button"
            className="rounded bg-amber-400 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-950 hover:bg-amber-300"
          >
            Ejecutar ▶
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-0 font-mono text-[13px] leading-relaxed">
        {lines.map((l) => (
          <Line key={l.n} number={l.n} tokens={l.tokens} colorFor={colorFor} />
        ))}
        <div className="border-l border-stone-800 bg-stone-900/40 px-3 py-1 text-right text-[11px] text-stone-600">
          4
        </div>
        <div className="px-4 py-1">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-stone-500">
            <span className="inline-block h-4 w-0.5 animate-pulse bg-amber-400/80" />
            <span className="text-stone-600 italic">
              // tu cursor estaría aquí
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

function Line({
  number,
  tokens,
  colorFor,
}: {
  number: number;
  tokens: { t: string; s: string }[];
  colorFor: Record<string, string>;
}) {
  return (
    <>
      <div className="select-none border-l border-stone-800 bg-stone-900/40 px-3 py-1 text-right text-[11px] text-stone-600">
        {number}
      </div>
      <div className="px-4 py-1">
        {tokens.map((tok, i) => (
          <span key={i} className={colorFor[tok.t]}>
            {tok.s}
          </span>
        ))}
      </div>
    </>
  );
}

function TerminalPanel() {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white">
      <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500">
            Terminal · pytest
          </span>
        </div>
        <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-800">
          2 de 3 tests
        </span>
      </div>

      <div className="bg-stone-950 p-4 font-mono text-[12px] leading-relaxed text-stone-300">
        <p>
          <span className="text-stone-500">$ </span>
          <span className="text-amber-300">python</span> main.py
        </p>
        <p className="text-stone-400">¿Tu edad? </p>
        <p className="text-stone-100">20</p>
        <p className="text-stone-100">21</p>
        <p className="mt-3 text-stone-500">
          ──────── running tests ────────
        </p>
        <p>
          <span className="text-emerald-400">PASS</span>{" "}
          <span className="text-stone-300">test_input_a_entero</span>
        </p>
        <p>
          <span className="text-emerald-400">PASS</span>{" "}
          <span className="text-stone-300">test_imprime_resultado</span>
        </p>
        <p>
          <span className="text-rose-400">FAIL</span>{" "}
          <span className="text-stone-300">test_maneja_entrada_invalida</span>
        </p>
        <p className="mt-1 ml-9 text-stone-500">
          ↳ expected ValueError when input is &quot;veinte&quot;, got
          uncaught exception
        </p>
        <p className="mt-3 text-stone-400">2 passed, 1 failed in 0.04s</p>
      </div>

      <TestsList />
    </article>
  );
}

function TestsList() {
  const tests = [
    {
      name: "Convierte el input a entero",
      status: "pass" as const,
    },
    {
      name: "Imprime el resultado correctamente",
      status: "pass" as const,
    },
    {
      name: "Maneja entradas inválidas con try/except",
      status: "fail" as const,
      hint: "Bonus opcional — el bloque se considera resuelto sin esto.",
    },
  ];
  return (
    <ul className="border-t border-stone-200 bg-stone-50">
      {tests.map((t, i) => (
        <li
          key={t.name}
          className={`flex items-start gap-3 px-4 py-2.5 ${
            i !== 0 ? "border-t border-stone-200" : ""
          }`}
        >
          {t.status === "pass" ? (
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white">
              ✓
            </span>
          ) : (
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white">
              ✕
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p
              className={`text-sm ${
                t.status === "fail"
                  ? "font-medium text-rose-900"
                  : "text-stone-800"
              }`}
            >
              {t.name}
            </p>
            {t.hint && (
              <p className="mt-0.5 text-[11px] text-stone-500">{t.hint}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function PanelHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="border-b border-stone-200 bg-stone-50 px-5 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
        {title}
      </p>
      {subtitle && (
        <p className="mt-0.5 text-xs text-stone-600">{subtitle}</p>
      )}
    </div>
  );
}

function ActionsRow() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <button className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-semibold text-stone-50 hover:bg-stone-800">
        Enviar respuesta
      </button>
      <button className="rounded-md border border-stone-200 px-5 py-2.5 text-sm text-stone-700 hover:bg-stone-100">
        Pedir pista
      </button>
      <button className="rounded-md px-3 py-2.5 text-sm text-stone-500 hover:bg-stone-100">
        Ver solución
      </button>
      <p className="ml-auto text-xs text-stone-500">
        El profesor verá cada intento y su tiempo.
      </p>
    </div>
  );
}

function LayoutNotes() {
  return (
    <aside className="mt-10 rounded-xl border border-dashed border-amber-300 bg-amber-50/60 p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-900">
        Decisiones técnicas para implementar
      </p>
      <h3 className="mt-1 text-lg font-semibold tracking-tight text-stone-900">
        El bloque más caro de programar
      </h3>
      <ul className="mt-3 ml-5 list-disc space-y-2 text-xs leading-relaxed text-stone-700">
        <li>
          <strong>Editor:</strong> Monaco (el mismo de VSCode) por familiaridad
          y soporte de Python out of the box. Alternativa más liviana:
          CodeMirror 6.
        </li>
        <li>
          <strong>Ejecución:</strong> Pyodide (Python en el browser via
          WebAssembly). Cero costo de servidor, cero riesgo de exploits a tu
          infra, pero más lento que un sandbox real.
        </li>
        <li>
          <strong>Tests:</strong> los corremos en el mismo Pyodide. Para v2
          podemos pasar a un sandbox server-side con Docker (Judge0, Piston) si
          necesitamos más control.
        </li>
        <li>
          <strong>Terminal:</strong> xterm.js. Para wireframe lo simulamos con
          un <code className="font-mono">&lt;pre&gt;</code>.
        </li>
        <li>
          <strong>Mobile:</strong> tabs apiladas (Enunciado / Código /
          Terminal). El layout de 3 paneles no funciona bajo 768px — no vale la
          pena forzarlo.
        </li>
      </ul>
    </aside>
  );
}
