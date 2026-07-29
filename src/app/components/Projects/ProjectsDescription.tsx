import { motion } from "framer-motion";
import { FaReact, FaJsSquare } from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";

export default function ProjectsDescription() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.39, duration: 0.6, ease: "easeInOut" }}
            className="space-y-4 mt-8">
            <p className="font-normal text-base text-gray-900 dark:text-gray-100">
                Estos son algunos de los proyectos en los que he invertido tiempo y esfuerzo. Cada uno refleja desafíos superados, aprendizaje constante <span role="img" aria-label="libro">📚</span> y mi compromiso con soluciones funcionales y bien diseñadas <span role="img" aria-label="objetivo">🎯</span>. ¡Te invito a explorarlos!
            </p>

            <p className="font-normal text-base text-gray-900 dark:text-gray-100 mt-2">
                A continuación, te comparto algunas de las tecnologías que he estado utilizando en estos proyectos:
            </p>

            <ul className="mt-2 flex flex-wrap justify-center items-center gap-3 mx-auto max-w-xl" role="list" aria-label="Lista de tecnologías utilizadas">
                <li className="flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 shadow-sm dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
                    <FaReact className="h-5 w-5 text-sky-500" />
                    React
                </li>
                <li className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                    <RiNextjsFill className="h-5 w-5 text-slate-800 dark:text-slate-100" />
                    Next.js
                </li>
                <li className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                    <FaJsSquare className="h-5 w-5 text-amber-500" />
                    JavaScript
                </li>
                <li className="flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700 shadow-sm dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300">
                    <RiTailwindCssFill className="h-5 w-5 text-cyan-500" />
                    Tailwind CSS
                </li>
            </ul>
        </motion.div>
    );
}
