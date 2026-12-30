import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada | Aristides Rodríguez",
  description: "La página que buscas no existe o ha sido movida.",
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[60vh] max-w-210 flex-col items-center justify-center gap-4 px-8 py-8 mt-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        Error 404
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-gray-100">
        Página no encontrada
      </h1>
      <p className="max-w-md text-base text-gray-600 dark:text-neutral-400">
        La página que buscas no existe o ha sido movida.
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex items-center justify-center rounded-full border border-accent-bright bg-accent-bright px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent-bright-hover hover:bg-accent-bright-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
