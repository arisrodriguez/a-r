"use client";
import { motion } from "framer-motion";

export default function ProjectsHeader() {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl dark:text-neutral-100">
        Proyectos
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.13, duration: 0.6, ease: "easeInOut" }}
        className="font-medium text-base text-gray-500 dark:text-neutral-400"
      >
        Mi lado creativo
      </motion.p>
    </div>
  );
}
