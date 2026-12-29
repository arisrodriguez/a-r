"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiBriefcase } from "react-icons/fi";

const experience = [
  {
    id: 1,
    title: "Analista de Procesos",
    company: "Acerta Seguros",
    period: "2025 — 2026",
    logo: "/images/logo-acerta.webp",
    link: "https://acertaseguros.com/",
  },
  {
    id: 2,
    title: "Desarrollador Web",
    company: "Freelance",
    period: "2023 — 2025",
    logo: "/images/logo-mi-web.webp",
    link: "https://a-r-dev.vercel.app/",
  },
];

export default function AboutExperience() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.39, duration: 0.6, ease: "easeInOut" }}
      className="mt-16"
    >
      <h2 className="flex items-center gap-2 font-medium text-xl text-gray-500 dark:text-neutral-400 mb-8">
        <FiBriefcase
          className="h-4 w-4 shrink-0 text-accent-icon"
          aria-hidden="true"
        />
        Experiencia
      </h2>
      <ul className="flex max-w-[560px] flex-col gap-7">
        {experience.map((item) => (
          <li key={item.id}>
            <a
              className="group flex w-full items-start justify-between gap-3 rounded-xl sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <Image
                  src={item.logo}
                  alt={`Logo de ${item.company}`}
                  width={60}
                  height={60}
                  quality={75}
                  unoptimized
                  className="rounded-full border border-neutral-200 shadow-md dark:border-neutral-700"
                />
                <div className="flex flex-col gap-px min-w-0">
                  <p className="text-neutral-900 dark:text-gray-100 text-base transition-colors duration-200 group-hover:text-accent">
                    {item.title}
                  </p>
                  <p className="text-gray-500 dark:text-neutral-400 text-base">
                    {item.company}
                  </p>
                </div>
              </div>
              <span className="flex-shrink-0 whitespace-nowrap pt-0.5 text-right text-sm font-medium tabular-nums text-neutral-500 dark:text-neutral-400">
                {item.period}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
