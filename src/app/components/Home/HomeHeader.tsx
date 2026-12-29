import HomeContact from "./HomeContact";
import { TechPill, type TechName } from "../ui/tech";

const stack: TechName[] = ["React", "Next.js", "JavaScript", "Tailwind CSS"];

export default function HomeHeader() {
  return (
    <section
      aria-labelledby="presentacion-heading"
      className="relative isolate flex flex-col items-center text-center px-4"
    >
      {/* Glow decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[min(100%,42rem)] -translate-x-1/2 rounded-full bg-green-500/10 blur-3xl dark:bg-green-400/10"
      />

      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
        <span aria-hidden="true" className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-bright opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-bright shadow-[0_0_10px_var(--color-accent-bright)]" />
        </span>
        Disponible para proyectos
      </p>

      {/* H1 optimizado para ser LCP */}
      <h1
        className="font-bold tracking-tight text-balance text-neutral-800 dark:text-gray-100 text-4xl sm:text-5xl lg:text-6xl"
        id="presentacion-heading"
      >
        Hola, soy Aristides.
      </h1>

      <p className="font-semibold text-xl sm:text-2xl mt-3 bg-linear-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent dark:from-green-400 dark:via-emerald-400 dark:to-lime-300">
        A veces construyo cosas.
      </p>

      <p className="font-normal text-gray-600 dark:text-gray-300 text-base mt-6 max-w-xl text-pretty">
        Desarrollador de software, runner y creador de contenido panameño.
        Construyo soluciones digitales que unen tecnología, diseño y estilo de
        vida.
      </p>

      <ul
        className="mt-8 flex flex-wrap items-center justify-center gap-2"
        aria-label="Tecnologías que utilizo"
      >
        {stack.map((tech) => (
          <li key={tech}>
            <TechPill tech={tech} />
          </li>
        ))}
      </ul>

      <HomeContact />
    </section>
  );
}
