import { FiBookOpen } from "react-icons/fi";

export default function AboutStory() {
  return (
    <div className="fade-up">
      <h2 className="flex items-center gap-2 font-medium text-xl text-gray-500 dark:text-neutral-400 mb-8">
        <FiBookOpen
          className="h-4 w-4 shrink-0 text-accent-icon"
          aria-hidden="true"
        />
        Mi historia
      </h2>
      <div className="max-w-[65ch] space-y-4 text-base leading-7 text-neutral-900 dark:text-neutral-100">
        <p className="text-pretty">
          Mi interés por el desarrollo de software surgió de una manera
          inesperada. Mientras estudiaba Ingeniería Electromecánica, descubrí la
          programación en una de mis materias y me sorprendió lo mucho que
          disfrutaba resolver problemas mediante el código. Fue entonces cuando
          decidí seguir ese camino y convertir ese interés en mi profesión.
        </p>
        <p className="text-pretty">
          Más allá de la tecnología, creo en el valor de contribuir a los demás.
          Dedico parte de mi tiempo al servicio comunitario junto a jóvenes de
          mi comunidad, promoviendo la unidad, el aprendizaje y el espíritu de
          servicio. También encuentro en el running, el entrenamiento y la
          naturaleza espacios para retarme, mantener el equilibrio y seguir
          creciendo.
        </p>
      </div>
    </div>
  );
}
