"use client";
import { motion } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";

export default function HomeContact() {
  const links = [
    {
      href: "mailto:aris.devx@gmail.com",
      title: "correo",
      ariaLabel: "correo",
      label: "Escríbeme",
      icon: MdEmail,
      delay: 0.39,
    },
    {
      href: "https://www.linkedin.com/in/aristides-rodriguez-pa/",
      title: "LinkedIn",
      ariaLabel: "LinkedIn",
      label: "LinkedIn",
      icon: FaLinkedin,
      delay: 0.45,
    },
  ];

  return (
    <div className="mx-auto mt-12 grid w-full max-w-sm grid-cols-1 gap-3 sm:grid-cols-2">
      {links.map(({ href, title, ariaLabel, label, icon: Icon, delay }) => (
        <motion.a
          key={title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.6, ease: "easeInOut" }}
          href={href}
          title={title}
          aria-label={ariaLabel}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-800 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.25)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.35)] dark:hover:border-blue-500 dark:hover:bg-slate-800 dark:hover:text-blue-300"
        >
          <Icon className="text-lg transition-transform duration-200 group-hover:scale-105" />
          {label}
        </motion.a>
      ))}
    </div>
  );
}
