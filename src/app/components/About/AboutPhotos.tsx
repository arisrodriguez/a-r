"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiActivity, FiSun, FiUsers } from "react-icons/fi";

const photos = [
  {
    src: "/images/runner-mode.webp",
    alt: "Corriendo en una competencia",
    phrase: "Disciplina y constancia",
    icon: FiActivity,
    tilt: "rotate-3",
    className: "hidden sm:block",
  },
  {
    src: "/images/formal-vibes.webp",
    alt: "Retrato al aire libre",
    phrase: "Curiosidad siempre",
    icon: FiSun,
    tilt: "-rotate-2",
    className: "",
  },
  {
    src: "/images/camp-vibes.webp",
    alt: "Fogata con jóvenes de la comunidad",
    phrase: "Crecer juntos",
    icon: FiUsers,
    tilt: "rotate-3",
    className: "hidden md:block",
  },
];

export default function AboutPhotos() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.39, duration: 0.6, ease: "easeInOut" }}
      className="flex items-center justify-center gap-4 mx-auto py-18"
    >
      {photos.map(({ src, alt, phrase, icon: Icon, tilt, className }) => (
        <button
          key={src}
          type="button"
          aria-label={`${alt}. ${phrase}`}
          className={`group w-[250px] cursor-pointer appearance-none rounded-xl border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${tilt} ${className}`}
        >
          <div className="relative h-[268px] w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-safe:group-hover:[transform:perspective(1000px)_rotateY(180deg)] motion-safe:group-focus-within:[transform:perspective(1000px)_rotateY(180deg)] motion-reduce:transition-none">
            {/* Frente */}
            <div className="absolute inset-0 overflow-hidden rounded-xl shadow-xl [backface-visibility:hidden]">
              <Image
                src={src}
                alt={alt}
                width={250}
                height={268}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Reverso */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl border border-neutral-200/80 bg-white px-4 text-center shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-neutral-700/70 dark:bg-neutral-800"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent-border bg-accent-soft text-accent-icon">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-pretty text-sm leading-snug font-semibold text-neutral-900 dark:text-neutral-100">
                {phrase}
              </p>
            </div>
          </div>
        </button>
      ))}
    </motion.div>
  );
}
