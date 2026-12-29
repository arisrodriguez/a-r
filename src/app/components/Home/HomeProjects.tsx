"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const proyectos = [
  {
    title: "Hermes App",
    desc: "Optimiza tu rendimiento calculando ritmos de carrera personalizados para entrenamientos y competencias.",
    image: "/images/portada-hermes.webp",
    Link: "/proyectos/hermes",
  },
  {
    title: "MacroFit",
    desc: "Calcula tus macronutrientes según tu peso y objetivo fitness para una nutrición personalizada.",
    image: "/images/portada-macrofit.webp",
    Link: "/proyectos/macrofit",
  },
  {
    title: "Jóvenes SR",
    desc: "Promueve el aprendizaje, la música y el servicio comunitario entre los jóvenes de Santa Rosa.",
    image: "/images/portada-web-jsr.webp",
    Link: "/proyectos/web-jovenes-santa-rosa",
  },
];

export default function HomeProjects() {
  return (
    <section aria-labelledby="proyectos-heading" className="mt-20 w-full">
      <h2 className="flex items-center gap-2 font-medium text-xl text-gray-500 dark:text-neutral-400">
        <FiStar
          className="h-4 w-4 shrink-0 text-accent-icon"
          aria-hidden="true"
        />
        Destacados
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {proyectos.map((proyecto, i) => (
          <motion.div
            key={proyecto.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.1 * i, duration: 0.5, ease: "easeOut" }}
            className="h-full"
          >
            <Link href={proyecto.Link} className="group block h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg dark:border-neutral-700/70 dark:bg-neutral-800/70 dark:hover:border-neutral-600">
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <Image
                    src={proyecto.image}
                    alt={`Portada de ${proyecto.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 260px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-neutral-950/55 via-neutral-950/5 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-neutral-900 transition-colors duration-300 group-hover:text-accent dark:text-gray-100">
                    {proyecto.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-neutral-400">
                    {proyecto.desc}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-accent">
                    Ver proyecto
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
