"use client";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin, FaDiscord } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { RiTwitterXFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";

const links = [
  {
    href: "mailto:aris.devx@gmail.com",
    icon: <MdEmail className="text-xl" />,
    label: "Correo",
  },
  {
    href: "https://www.linkedin.com/in/aristides-rodriguez-pa/",
    icon: <FaLinkedin className="text-xl" />,
    label: "Linkedin",
  },
  {
    href: "https://github.com/arisrodriguez",
    icon: <FaGithub className="text-xl" />,
    label: "GitHub",
  },
  {
    href: "https://discord.gg/uRRk3BBPgq",
    icon: <FaDiscord className="text-xl" />,
    label: "Discord",
  },
  {
    href: "https://instagram.com/soyizzat/",
    icon: <FaInstagram className="text-xl" />,
    label: "Instagram",
  },
  {
    href: "https://x.com/soyizzat",
    icon: <RiTwitterXFill className="text-xl" />,
    label: "Twitter",
  },
];

export default function AboutSocialLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.39, duration: 0.6, ease: "easeInOut" }}
      className="mt-16"
    >
      <h2 className="font-medium text-xl text-gray-500 dark:text-neutral-400 mb-8">
        / Conectar
      </h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {links.map(({ href, icon, label }) => (
          <a
            key={label}
            href={href}
            className="group flex h-14 items-center justify-between rounded-2xl border border-neutral-200/80 bg-white/80 px-4 text-neutral-900 shadow-sm backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-100 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-50"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <div className="flex items-center gap-3">
              <span className="text-neutral-700 transition-colors duration-200 group-hover:text-neutral-900 dark:text-neutral-200 dark:group-hover:text-neutral-50">
                {icon}
              </span>
              <span className="text-sm font-medium">{label}</span>
            </div>
            <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
