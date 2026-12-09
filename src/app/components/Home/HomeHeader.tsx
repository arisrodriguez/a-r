"use client";
import { motion } from "framer-motion";
import HomeContact from "./HomeContact";

export default function HomeHeader() {
  return (
    <section
      aria-labelledby="presentacion-heading"
      className="flex flex-col items-center text-center px-4"
    >
      {/* H1 optimizado para ser LCP */}
      <h1
        className="font-bold text-neutral-800 dark:text-gray-100 text-4xl"
        id="presentacion-heading"
      >
        ¡Hola, soy Aristides!
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.13, duration: 0.6, ease: "easeInOut" }}
        className="font-semibold text-2xl mt-3 bg-linear-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:via-blue-500 dark:to-indigo-500"
      >
        A veces construyo cosas.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.26, duration: 0.6, ease: "easeInOut" }}
        className="font-normal text-gray-500 dark:text-gray-300 text-base mt-6 max-w-2xl"
      >
        Desarrollador de software, runner y creador de contenido panameño.
        Apasionado por construir soluciones digitales, explorar la creatividad a
        través del diseño web y compartir experiencias que conectan la
        tecnología, el deporte y el estilo de vida.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.39, duration: 0.6, ease: "easeInOut" }}
        className="mt-2 max-w-2xl"
      >
        <p className="font-normal text-gray-500 dark:text-gray-300 text-base">
          Últimamente he estado trabajando con tecnologías como:
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center px-2 pb-1 text-sm font-medium text-blue-600 transition-colors duration-200 dark:text-blue-400">
            React
          </span>
          <span className="inline-flex items-center px-2 pb-1 text-sm font-medium text-blue-600 transition-colors duration-200 dark:text-blue-400">
            Next.js
          </span>
          <span className="inline-flex items-center px-2 pb-1 text-sm font-medium text-blue-600 transition-colors duration-200 dark:text-blue-400">
            JavaScript
          </span>
          <span className="inline-flex items-center px-2 pb-1 text-sm font-medium text-blue-600 transition-colors duration-200 dark:text-blue-400">
            Tailwind CSS
          </span>
        </div>
      </motion.div>

      <HomeContact />
    </section>
  );
}
