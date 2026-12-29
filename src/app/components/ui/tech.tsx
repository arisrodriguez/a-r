import type { IconType } from "react-icons";
import { FaJsSquare, FaReact } from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";

export type TechName =
  | "React"
  | "Next.js"
  | "JavaScript"
  | "TypeScript"
  | "Tailwind CSS";

type Tech = {
  icon: IconType;
  iconColor: string;
  brandClasses: string;
};

export const techs: Record<TechName, Tech> = {
  React: {
    icon: FaReact,
    iconColor: "text-sky-500",
    brandClasses:
      "border-sky-200/80 bg-sky-50/80 text-sky-700 group-hover/pill:border-sky-300 group-hover/pill:bg-sky-100 group-hover/pill:text-sky-800 group-hover/pill:shadow-[0_0_18px_-5px_rgba(14,165,233,0.65)] dark:border-sky-900/70 dark:bg-sky-950/30 dark:text-sky-300 dark:group-hover/pill:border-sky-700 dark:group-hover/pill:bg-sky-950/60 dark:group-hover/pill:text-sky-200 dark:group-hover/pill:shadow-[0_0_18px_-5px_rgba(56,189,248,0.4)]",
  },
  "Next.js": {
    icon: RiNextjsFill,
    iconColor: "text-neutral-800 dark:text-neutral-100",
    brandClasses:
      "border-neutral-200/80 bg-neutral-50 text-neutral-700 group-hover/pill:border-neutral-400 group-hover/pill:bg-neutral-900 group-hover/pill:text-white group-hover/pill:shadow-[0_0_18px_-5px_rgba(115,115,115,0.55)] dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-200 dark:group-hover/pill:border-neutral-500 dark:group-hover/pill:bg-neutral-100 dark:group-hover/pill:text-neutral-900 dark:group-hover/pill:shadow-[0_0_18px_-5px_rgba(229,229,229,0.3)]",
  },
  JavaScript: {
    icon: FaJsSquare,
    iconColor: "text-amber-500",
    brandClasses:
      "border-amber-200/80 bg-amber-50/80 text-amber-700 group-hover/pill:border-amber-300 group-hover/pill:bg-amber-100 group-hover/pill:text-amber-800 group-hover/pill:shadow-[0_0_18px_-5px_rgba(245,158,11,0.6)] dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-300 dark:group-hover/pill:border-amber-700 dark:group-hover/pill:bg-amber-950/60 dark:group-hover/pill:text-amber-200 dark:group-hover/pill:shadow-[0_0_18px_-5px_rgba(251,191,36,0.35)]",
  },
  TypeScript: {
    icon: SiTypescript,
    iconColor: "text-blue-600 dark:text-blue-400",
    brandClasses:
      "border-blue-200/80 bg-blue-50/80 text-blue-700 group-hover/pill:border-blue-300 group-hover/pill:bg-blue-100 group-hover/pill:text-blue-800 group-hover/pill:shadow-[0_0_18px_-5px_rgba(49,120,198,0.6)] dark:border-blue-900/70 dark:bg-blue-950/30 dark:text-blue-300 dark:group-hover/pill:border-blue-700 dark:group-hover/pill:bg-blue-950/60 dark:group-hover/pill:text-blue-200 dark:group-hover/pill:shadow-[0_0_18px_-5px_rgba(96,165,250,0.35)]",
  },
  "Tailwind CSS": {
    icon: RiTailwindCssFill,
    iconColor: "text-cyan-500",
    brandClasses:
      "border-cyan-200/80 bg-cyan-50/80 text-cyan-700 group-hover/pill:border-cyan-300 group-hover/pill:bg-cyan-100 group-hover/pill:text-cyan-800 group-hover/pill:shadow-[0_0_18px_-5px_rgba(6,182,212,0.6)] dark:border-cyan-900/70 dark:bg-cyan-950/30 dark:text-cyan-300 dark:group-hover/pill:border-cyan-700 dark:group-hover/pill:bg-cyan-950/60 dark:group-hover/pill:text-cyan-200 dark:group-hover/pill:shadow-[0_0_18px_-5px_rgba(34,211,238,0.35)]",
  },
};

export function TechPill({ tech }: { tech: TechName }) {
  const { icon: Icon, iconColor } = techs[tech];

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-neutral-600 shadow-sm dark:border-neutral-700/70 dark:bg-neutral-800/60 dark:text-neutral-300">
      <Icon aria-hidden="true" className={`h-3.5 w-3.5 ${iconColor}`} />
      {tech}
    </span>
  );
}
