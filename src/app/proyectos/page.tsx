import type { Metadata } from "next";
import ProjectsContent from "../components/Projects/ProjectsContent";

export const metadata: Metadata = {
    title: "Proyectos | Aristides Rodríguez",
    description:
        "Explora los proyectos de Aristides Rodríguez: aplicaciones web, landing pages y herramientas hechas con React, Next.js y Tailwind CSS.",
    icons: {
        icon: "/favicon.ico",
    },
};

export default function ProyectosPage() {
    return (
        <ProjectsContent />
    );
}