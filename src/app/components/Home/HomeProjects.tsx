"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const proyectos = [
    {
        title: "Hermes App",
        desc: "Optimiza tu rendimiento calculando ritmos de carrera personalizados para entrenamientos y competencias.",
        Link: "/proyectos/hermes",
    },
    {
        title: "MacroFit",
        desc: "Calcula tus macronutrientes según tu peso y objetivo fitness para una nutrición personalizada.",
        Link: "/proyectos/macrofit",
    },
    {
        title: "Stellify",
        desc: "Crea constelaciones únicas del cielo según el día y lugar en que comenzó tu historia.",
        Link: "/proyectos/stellify",
    },
];

export default function HomeProjects() {
    return (
        <section aria-labelledby="proyectos-heading" className="mt-20">
            <h2 className="font-medium text-xl text-gray-500 dark:text-neutral-400">/ Destacados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {proyectos.map((proyecto, i) => (
                    <motion.div
                        key={proyecto.title}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: 0.1 * i, duration: 0.5, ease: "easeOut" }}
                    >
                        <Link href={proyecto.Link}>
                            <article className="group h-full rounded-2xl border border-neutral-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900/70 dark:hover:border-blue-700">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-neutral-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300">
                                        {proyecto.title}
                                    </h3>
                                    <span className="text-sm text-blue-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-blue-400">
                                        ↗
                                    </span>
                                </div>
                                <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-neutral-400">
                                    {proyecto.desc}
                                </p>
                            </article>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
