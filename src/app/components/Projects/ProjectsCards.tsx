"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { BsArrowUpRightSquareFill } from "react-icons/bs";
import { techs, type TechName } from "../ui/tech";

type Project = {
  title: string;
  desc: string;
  technologies: TechName[];
  image: string;
  Link: string;
  LinkGitHub?: string;
  LinkDemo?: string;
};

const proyectos: Project[] = [
  {
    title: "Hermes App",
    desc: "Optimiza tu rendimiento calculando ritmos de carrera personalizados para entrenamientos y competencias.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/portada-hermes.webp",
    Link: "/proyectos/hermes",
    LinkGitHub: "https://github.com/arisrodriguez/hermes-app",
    LinkDemo: "https://hermes-rc.vercel.app/",
  },
  {
    title: "MacroFit",
    desc: "Calcula tus macronutrientes según tu peso y objetivo fitness para una nutrición personalizada para un estilo de vidas más saludable.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/portada-macrofit.webp",
    Link: "/proyectos/macrofit",
    LinkGitHub: "https://github.com/arisrodriguez/macrofit",
    LinkDemo: "https://macrofit-orcin.vercel.app/",
  },
  {
    title: "Jóvenes de Santa Rosa",
    desc: "Un espacio para encontrarnos, desarrollar nuestras capacidades y aportar a la comunidad a través del aprendizaje, la música y el servicio.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/portada-web-jsr.webp",
    Link: "/proyectos/web-jovenes-santa-rosa",
    LinkGitHub: "https://github.com/arisrodriguez/web-jsr",
    LinkDemo: "https://web-jsr.vercel.app/",
  },
  {
    title: "Encuentro Juvenil 2026",
    desc: "Un encuentro para jóvenes donde compartimos juegos, naturaleza, conversaciones y momentos que inspiran.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: "/images/portada-evento-jovenes.webp",
    Link: "/proyectos/evento-jovenes",
    LinkGitHub:
      "https://github.com/arisrodriguez/evento-jovenes-santa-rosa-2026",
    LinkDemo: "https://evento-jovenes-santa-rosa-2026.vercel.app/",
  },
  {
    title: "Lecturify",
    desc: "Organiza tus libros por estado: por leer, leyendo o leídos, con seguimiento de tu progreso de lectura.",
    technologies: ["Next.js", "JavaScript", "Tailwind CSS"],
    image: "/images/portada-lecturify.webp",
    Link: "/proyectos/lecturify",
  },
  {
    title: "Stellify",
    desc: "Convierte momentos especiales en constelaciones personalizadas según la fecha, la hora y el lugar.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/portada-stellify.webp",
    Link: "/proyectos/stellify",
    LinkGitHub: "https://github.com/arisrodriguez/stellify",
    LinkDemo: "https://stellify-weld.vercel.app/",
  },
  {
    title: "Conferencias Bahá’ís de Panamá",
    desc: "Sitio informativo de las Conferencias Bahá'ís Globales realizadas en distintas regiones de Panamá.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/portada-conferencias.webp",
    Link: "/proyectos/conferencias",
    LinkGitHub:
      "https://github.com/arisrodriguez/global-bahais-conferences-panama",
    LinkDemo: "https://conferencias-bahai-panama.vercel.app/",
  },
];

export default function ProjectsCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.39, duration: 0.6, ease: "easeOut" }}
      className="mt-12"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {proyectos.map((proyecto) => (
          <article
            key={proyecto.title}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg dark:border-neutral-700/70 dark:bg-neutral-800/70 dark:hover:border-neutral-600"
          >
            {/* Portada */}
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <Image
                src={proyecto.image}
                alt={`Portada de ${proyecto.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 390px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-neutral-950/55 via-neutral-950/5 to-transparent" />
            </div>

            {/* Contenido */}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold text-neutral-900 transition-colors duration-300 group-hover:text-accent dark:text-gray-100">
                {proyecto.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500 dark:text-neutral-400">
                {proyecto.desc}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {proyecto.technologies.map((tech) => {
                  const { icon: Icon, brandClasses } = techs[tech];
                  return (
                    <Link
                      key={tech}
                      href={proyecto.Link}
                      tabIndex={-1}
                      className={`group/pill relative z-20 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all duration-300 ease-out group-hover/pill:-translate-y-0.5 ${brandClasses}`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="text-[13px] transition-transform duration-300 ease-out group-hover/pill:scale-125 group-hover/pill:-rotate-6"
                      />
                      {tech}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-neutral-200/70 pt-4 dark:border-neutral-800">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors group-hover:text-accent-hover">
                    Ver proyecto
                    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="flex items-center gap-2">
                    {proyecto.LinkGitHub && (
                      <a
                        href={proyecto.LinkGitHub}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub de ${proyecto.title}`}
                        title="Ver código en GitHub"
                        className="relative z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-neutral-50 text-neutral-600 transition-all duration-200 ease-out hover:scale-110 hover:border-accent-border hover:bg-accent-soft hover:text-accent-icon dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-300"
                      >
                        <FaGithub className="text-sm" />
                      </a>
                    )}
                    {proyecto.LinkDemo && (
                      <a
                        href={proyecto.LinkDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Demo de ${proyecto.title}`}
                        title="Ver demo"
                        className="relative z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-neutral-50 text-neutral-600 transition-all duration-200 ease-out hover:scale-110 hover:border-accent-border hover:bg-accent-soft hover:text-accent-icon dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-300"
                      >
                        <BsArrowUpRightSquareFill className="text-sm" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href={proyecto.Link}
              aria-label={`Ver detalles de ${proyecto.title}`}
              className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            />
          </article>
        ))}
      </div>
    </motion.div>
  );
}
