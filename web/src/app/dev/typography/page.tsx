import { Inter, Space_Grotesk, IBM_Plex_Sans, Geist } from "next/font/google";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/icons/google";

const geist = Geist({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });
const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type FontSpec = {
  id: string;
  name: string;
  className: string;
  voice: string;
  chosen?: boolean;
};

const fonts: FontSpec[] = [
  {
    id: "geist",
    name: "Geist Sans",
    className: geist.className,
    voice:
      "Diseñada por Vercel. Neutra, geométrica, muy técnica. Riesgo: 'todas las páginas de Next se ven iguales'.",
  },
  {
    id: "inter",
    name: "Inter",
    className: inter.className,
    voice:
      "El default seguro. Excelente legibilidad en tamaños pequeños. Riesgo: cero personalidad — se 'desaparece'.",
  },
  {
    id: "space-grotesk",
    name: "Space Grotesk",
    className: spaceGrotesk.className,
    voice:
      "Geométrica con carácter. La a de doble piso, la g abierta, la hacen reconocible. Riesgo en párrafos largos.",
  },
  {
    id: "ibm-plex",
    name: "IBM Plex Sans",
    className: ibmPlex.className,
    voice:
      "Diseñada por IBM como su corporate font. Técnica, profesional, ligeramente austera. Familia completa (sans + serif + mono). ESTA ES LA ELEGIDA.",
    chosen: true,
  },
];

export default function TypographyPage() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <header className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Comparativa
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tipografías
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            La fuente elegida está marcada. Esta página queda como referencia.
          </p>
        </header>
        <div className="space-y-8">
          {fonts.map((f) => (
            <FontSpecimen key={f.id} font={f} />
          ))}
        </div>
      </div>
    </main>
  );
}

function FontSpecimen({ font }: { font: FontSpec }) {
  return (
    <article
      className={`relative overflow-hidden rounded-xl border bg-card ${
        font.chosen ? "border-amber-400" : "border-border"
      } ${font.className}`}
    >
      {font.chosen && (
        <span className="absolute right-4 top-4 z-10 rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-950">
          Elegida
        </span>
      )}
      <div className="grid gap-0 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5 border-border p-8 lg:border-r">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Tipografía
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              {font.name}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {font.voice}
          </p>
          <div className="space-y-2">
            <p className="text-3xl font-semibold tracking-tight">
              ABCabc123 · Áéíóú ñÑ
            </p>
            <p className="text-sm text-muted-foreground">
              The quick brown fox jumps over the lazy dog. — Una plataforma
              para enseñar a programar.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden bg-stone-950 p-8 text-stone-50">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(251,191,36,0.28), transparent 55%), radial-gradient(circle at 80% 70%, rgba(251,113,133,0.18), transparent 55%)",
            }}
          />
          <div className="relative space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400">
              Aprende programación
            </p>
            <h4 className="text-balance text-2xl font-semibold leading-tight tracking-tight">
              Una plataforma para enseñar a programar,
              <span className="text-stone-400">
                {" "}
                con control real del docente.
              </span>
            </h4>
            <p className="text-sm text-stone-300">
              Lecciones con teoría, alternativas y desafíos de código.
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="lg"
                className="h-10 gap-3 bg-white text-sm text-stone-950 hover:bg-stone-100"
              >
                <GoogleIcon className="size-5" />
                Continuar con Google
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
