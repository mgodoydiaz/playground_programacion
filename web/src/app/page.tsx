import { auth, signIn, signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/icons/google";

export default async function Home() {
  const session = await auth();

  if (session?.user) {
    return <SignedInView email={session.user.email ?? "sin email"} />;
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <BrandingPanel />
      <LoginPanel />
    </main>
  );
}

function BrandingPanel() {
  return (
    <section className="relative hidden flex-col justify-between overflow-hidden bg-stone-950 p-12 text-stone-50 lg:flex">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(251,191,36,0.28), transparent 55%), radial-gradient(circle at 80% 70%, rgba(251,113,133,0.18), transparent 55%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <header className="relative flex items-center gap-2 font-mono text-sm tracking-tight">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-stone-950">
          {"{}"}
        </span>
        <span>playground.dev</span>
      </header>

      <div className="relative space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400">
          Aprende programación
        </p>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
          Una plataforma para enseñar a programar,
          <span className="text-stone-400"> con control real del docente.</span>
        </h1>
        <ul className="space-y-3 text-sm text-stone-300">
          <FeatureItem>Lecciones con teoría, alternativas y desafíos de código.</FeatureItem>
          <FeatureItem>Tracking de avance, tiempo e intentos por alumno.</FeatureItem>
          <FeatureItem>Multi-tenant — cada universidad o curso, su propio espacio.</FeatureItem>
        </ul>
      </div>

      <footer className="relative font-mono text-xs text-stone-500">
        Fase 0 · smoke test de autenticación
      </footer>
    </section>
  );
}

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
      />
      <span>{children}</span>
    </li>
  );
}

function LoginPanel() {
  return (
    <section className="flex items-center justify-center p-6 sm:p-12">
      <div className="w-full max-w-sm space-y-8">
        <div className="space-y-2 text-center lg:text-left">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Bienvenido de vuelta
          </h2>
          <p className="text-sm text-muted-foreground">
            Entra con tu cuenta institucional para acceder a tus cursos.
          </p>
        </div>

        <form
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/" });
          }}
        >
          <Button
            type="submit"
            variant="outline"
            size="lg"
            className="h-11 w-full gap-3 text-sm"
          >
            <GoogleIcon className="size-5" />
            Continuar con Google
          </Button>
        </form>

        <p className="text-balance text-center text-xs leading-relaxed text-muted-foreground lg:text-left">
          Al continuar aceptas que registremos tu actividad en la plataforma
          (avance, tiempo en cada lección e IP de conexión) para fines docentes.
        </p>
      </div>
    </section>
  );
}

function SignedInView({ email }: { email: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6 rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Sesión activa
          </p>
          <p className="text-lg font-medium text-foreground">{email}</p>
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <Button type="submit" variant="outline" className="w-full">
            Cerrar sesión
          </Button>
        </form>
      </div>
    </main>
  );
}
