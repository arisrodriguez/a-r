"use client";
import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";

export default function AboutStory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.39, duration: 0.6, ease: "easeInOut" }}
    >
      <h2 className="flex items-center gap-2 font-medium text-xl text-gray-500 dark:text-neutral-400 mb-8">
        <FiBookOpen
          className="h-4 w-4 shrink-0 text-accent-icon"
          aria-hidden="true"
        />
        Mi historia
      </h2>
      <p className="font-normal text-base text-gray-900 dark:text-gray-100">
        Mi interés por el desarrollo de software surgió de una manera
        inesperada. Mientras estudiaba Ingeniería Electromecánica, descubrí la
        programación en una de mis materias y me sorprendió lo mucho que
        disfrutaba resolver problemas mediante el código. Fue entonces cuando
        decidí seguir ese camino y convertir ese interés en mi profesión.
      </p>
      <p className="mt-4 font-normal text-base text-gray-900 dark:text-gray-100">
        Más allá de la tecnología, creo en el valor de contribuir a los demás.
        Dedico parte de mi tiempo al servicio comunitario junto a jóvenes de mi
        comunidad, promoviendo la unidad, el aprendizaje y el espíritu de
        servicio. También encuentro en el running, el entrenamiento y la
        naturaleza espacios para retarme, mantener el equilibrio y seguir
        creciendo.
      </p>
    </motion.div>
  );
}
