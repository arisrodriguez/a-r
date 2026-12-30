"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="mx-auto flex min-h-[60vh] max-w-210 flex-col items-center justify-center gap-4 px-8 py-8 mt-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        Algo salió mal
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-gray-100">
        No pudimos mostrar esta página
      </h1>
      <p className="max-w-md text-base text-gray-600 dark:text-neutral-400">
        Ocurrió un error inesperado. Puedes intentar de nuevo.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-accent-bright bg-accent-bright px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent-bright-hover hover:bg-accent-bright-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Intentar de nuevo
      </button>
    </main>
  );
}
