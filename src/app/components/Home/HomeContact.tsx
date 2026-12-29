"use client";
import { motion } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";

export default function HomeContact() {
  const links = [
    {
      href: "mailto:aris.devx@gmail.com",
      title: "correo",
      ariaLabel: "Escríbeme por correo",
      label: "Escríbeme",
      icon: MdEmail,
      delay: 0.39,
      variant: "primary",
    },
    {
      href: "https://www.linkedin.com/in/aristides-rodriguez-pa/",
      title: "LinkedIn",
      ariaLabel: "LinkedIn",
      label: "LinkedIn",
      icon: FaLinkedin,
      delay: 0.45,
      variant: "secondary",
    },
  ];

  const baseClass =
    "group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const variants = {
    primary:
      "border-accent-bright bg-accent-bright text-accent-contrast shadow-[0_10px_24px_-12px_rgba(34,197,94,0.55)] hover:border-accent-bright-hover hover:bg-accent-bright-hover dark:shadow-[0_10px_24px_-12px_rgba(74,222,128,0.4)]",
    secondary:
      "border-neutral-200/80 bg-white/80 text-neutral-900 shadow-sm hover:border-neutral-300 hover:bg-neutral-200/70 hover:text-neutral-950 dark:border-neutral-700/70 dark:bg-neutral-800/70 dark:text-neutral-100 dark:hover:border-neutral-500 dark:hover:bg-neutral-700/70 dark:hover:text-neutral-50",
  };

  return (
    <div className="mx-auto mt-10 grid w-full max-w-sm grid-cols-1 gap-3 sm:grid-cols-2">
      {links.map(
        ({ href, title, ariaLabel, label, icon: Icon, delay, variant }) => (
          <motion.a
            key={title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6, ease: "easeInOut" }}
            href={href}
            title={title}
            aria-label={ariaLabel}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              href.startsWith("mailto:") ? undefined : "noopener noreferrer"
            }
            className={`${baseClass} ${variants[variant as keyof typeof variants]}`}
          >
            <Icon className="text-lg transition-transform duration-200 group-hover:scale-105" />
            {label}
          </motion.a>
        ),
      )}
    </div>
  );
}
