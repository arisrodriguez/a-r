"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaFolder, FaGithub, FaArrowRight } from "react-icons/fa";
import { BsArrowUpRightSquareFill } from "react-icons/bs";

export default function ProjectsCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.39, duration: 0.6, ease: "easeOut" }}
      className="mt-16"
    >
      <h2 className="font-medium text-xl text-gray-500 dark:text-neutral-400 mb-6">
        / Proyectos
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[
          {
            title: "Stellify",
            desc: "Stellify crea constelaciones únicas del cielo según el día y lugar en que comenzó tu historia.",
            technologies: "React - Javascript - Tailwind CSS - API",
            Link: "/proyectos/stellify",
            LinkGitHub: "https://github.com/arisrodriguez/stellify",
            LinkDemo: "https://stellify-weld.vercel.app/",
          },
          {
            title: "Hermes App",
            desc: "Optimiza tu rendimiento calculando ritmos de carrera personalizados para entrenamientos y competencias.",
            technologies: "React - Javascript - Tailwind CSS",
            Link: "/proyectos/hermes",
            LinkGitHub: "https://github.com/arisrodriguez/hermes-app",
            LinkDemo: "https://hermes-rc.vercel.app/",
          },
          {
            title: "MacroFit",
            desc: "Calcula tus macronutrientes según tu peso y objetivo fitness para una nutrición personalizada.",
            technologies: "React - Javascript - Tailwind CSS",
            Link: "/proyectos/macrofit",
            LinkGitHub: " https://github.com/arisrodriguez/macrofit",
            LinkDemo: "https://macrofit-orcin.vercel.app/",
          },
          {
            title: "Conferencias Bahá’ís de Panamá",
            desc: "Un espacio para explorar la unidad humana y construir juntos una sociedad más espiritual y solidaria.",
            technologies: "React - Javascript - Tailwind CSS",
            Link: "/proyectos/conferencias",
            LinkGitHub:
              "https://github.com/arisrodriguez/global-bahais-conferences-panama",
            LinkDemo: "https://conferencias-bahai-panama.vercel.app/",
          },
        ].map((proyecto) => (
          <article
            key={proyecto.title}
            className="group relative rounded-2xl border border-neutral-200/80 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900/70 dark:hover:border-blue-700"
          >
            <div className="mb-8 flex items-center justify-between">
              <FaFolder className="text-2xl text-neutral-900 dark:text-gray-100" />
              <div className="flex items-center gap-4">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  href={proyecto.LinkGitHub}
                >
                  <FaGithub className="text-2xl text-neutral-900 transition-all duration-300 hover:scale-110 hover:rotate-6 hover:text-blue-500 dark:text-gray-100" />
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Demo"
                  href={proyecto.LinkDemo}
                >
                  <BsArrowUpRightSquareFill className="text-xl text-neutral-900 transition-all duration-300 hover:scale-110 hover:rotate-6 hover:text-blue-500 dark:text-gray-100" />
                </a>
              </div>
            </div>

            <h1 className="mb-4 text-xl font-bold text-neutral-900 dark:text-gray-100">
              {proyecto.title}
            </h1>
            <p className="mb-6 text-base font-normal text-gray-500 dark:text-neutral-400">
              {proyecto.desc}
            </p>

            <p className="mb-8 text-sm font-normal text-gray-500 dark:text-neutral-400">
              {proyecto.technologies}
            </p>

            <Link
              href={proyecto.Link}
              className="group/link absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-200 ease-in-out hover:bg-blue-500 hover:shadow-md dark:bg-gray-100 dark:text-neutral-800 dark:hover:bg-blue-600 dark:hover:text-white"
            >
              Ver más
              <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                <FaArrowRight />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
