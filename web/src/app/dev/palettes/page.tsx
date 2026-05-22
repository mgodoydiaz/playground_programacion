type Palette = {
  id: string;
  name: string;
  description: string;
  surface: string;
  accentA: { className: string; cssRgb: string };
  accentB: { className: string; cssRgb: string };
  bulletClass: string;
  eyebrowClass: string;
  titleHighlightClass: string;
  chosen?: boolean;
};

const palettes: Palette[] = [
  {
    id: "actual",
    name: "Neutral — Índigo + Esmeralda",
    description:
      "Neutra, tech-friendly. Acentos en tonos fríos. Era el default.",
    surface: "bg-zinc-950",
    accentA: { className: "text-indigo-400", cssRgb: "rgba(99,102,241,0.25)" },
    accentB: { className: "text-emerald-400", cssRgb: "rgba(16,185,129,0.18)" },
    bulletClass: "bg-emerald-400",
    eyebrowClass: "text-zinc-400",
    titleHighlightClass: "text-zinc-400",
  },
  {
    id: "calida",
    name: "Cálida — Ámbar + Coral",
    description:
      "Más acogedora, menos tech-genérica. Transmite cercanía. ESTA ES LA ELEGIDA.",
    surface: "bg-stone-950",
    accentA: { className: "text-amber-400", cssRgb: "rgba(251,191,36,0.28)" },
    accentB: { className: "text-rose-400", cssRgb: "rgba(251,113,133,0.18)" },
    bulletClass: "bg-amber-400",
    eyebrowClass: "text-stone-400",
    titleHighlightClass: "text-stone-400",
    chosen: true,
  },
  {
    id: "academica",
    name: "Académica — Azul profundo + Cian",
    description:
      "Sobria, institucional. Si quieres que se vea como herramienta universitaria seria.",
    surface: "bg-slate-950",
    accentA: { className: "text-sky-400", cssRgb: "rgba(56,189,248,0.28)" },
    accentB: { className: "text-cyan-300", cssRgb: "rgba(34,211,238,0.18)" },
    bulletClass: "bg-sky-400",
    eyebrowClass: "text-slate-400",
    titleHighlightClass: "text-slate-400",
  },
  {
    id: "bold",
    name: "Bold — Violeta + Fucsia",
    description:
      "Más jugada, vibe 'producto moderno' con personalidad propia.",
    surface: "bg-zinc-950",
    accentA: { className: "text-violet-400", cssRgb: "rgba(167,139,250,0.30)" },
    accentB: { className: "text-fuchsia-400", cssRgb: "rgba(232,121,249,0.18)" },
    bulletClass: "bg-violet-400",
    eyebrowClass: "text-zinc-400",
    titleHighlightClass: "text-zinc-400",
  },
];

export default function PalettesPage() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <header className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Comparativa
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Paletas
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            La paleta elegida está marcada. Esta página se queda como registro
            histórico de las opciones que consideramos.
          </p>
        </header>
        <div className="grid gap-6 lg:grid-cols-2">
          {palettes.map((p) => (
            <PaletteCard key={p.id} palette={p} />
          ))}
        </div>
      </div>
    </main>
  );
}

function PaletteCard({ palette }: { palette: Palette }) {
  return (
    <article
      className={`relative overflow-hidden rounded-xl border bg-card ${
        palette.chosen ? "border-amber-400" : "border-border"
      }`}
    >
      {palette.chosen && (
        <span className="absolute right-3 top-3 z-10 rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-950">
          Elegida
        </span>
      )}
      <MiniLoginMock palette={palette} />
      <div className="space-y-2 p-5">
        <h3 className="text-sm font-semibold tracking-tight">{palette.name}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {palette.description}
        </p>
        <div className="flex gap-4 pt-2">
          <Swatch className={palette.surface} label="surface" dark />
          <Swatch className={palette.bulletClass} label="accent A" />
          <Swatch
            className={palette.accentB.className.replace("text-", "bg-")}
            label="accent B"
          />
        </div>
      </div>
    </article>
  );
}

function Swatch({
  className,
  label,
  dark,
}: {
  className: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-block h-5 w-5 rounded ${className} ${
          dark ? "ring-1 ring-border" : ""
        }`}
      />
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

function MiniLoginMock({ palette }: { palette: Palette }) {
  return (
    <div
      className={`relative h-56 overflow-hidden p-6 text-zinc-50 ${palette.surface}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, ${palette.accentA.cssRgb}, transparent 55%), radial-gradient(circle at 80% 70%, ${palette.accentB.cssRgb}, transparent 55%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center gap-2 font-mono text-xs tracking-tight">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white text-[10px] text-zinc-950">
            {"{}"}
          </span>
          <span>playground.dev</span>
        </div>
        <div>
          <p
            className={`font-mono text-[10px] uppercase tracking-[0.2em] ${palette.eyebrowClass}`}
          >
            Aprende programación
          </p>
          <p className="mt-1.5 text-base font-semibold leading-tight tracking-tight">
            Enseñar a programar,
            <span className={palette.titleHighlightClass}>
              {" "}
              con control real.
            </span>
          </p>
          <div className="mt-2 flex items-center gap-2 text-[11px]">
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${palette.bulletClass}`}
            />
            <span className="text-zinc-300">Tracking detallado por alumno</span>
          </div>
        </div>
      </div>
    </div>
  );
}
