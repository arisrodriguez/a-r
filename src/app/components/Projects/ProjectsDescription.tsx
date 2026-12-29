import { motion } from "framer-motion";
import { TechPill, type TechName } from "../ui/tech";

const stack: TechName[] = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
];

export default function ProjectsDescription() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.26, duration: 0.6, ease: "easeInOut" }}
      className="max-w-[60ch] space-y-6"
    >
      <p className="text-pretty text-base leading-7 font-normal text-neutral-600 dark:text-neutral-300">
        Una selección de proyectos donde combino diseño y código para resolver
        problemas reales.
      </p>

      <div>
        <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
          Tecnologías
        </p>
        <ul
          className="flex flex-wrap items-center gap-2"
          role="list"
          aria-label="Tecnologías utilizadas"
        >
          {stack.map((tech) => (
            <li key={tech}>
              <TechPill tech={tech} />
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
