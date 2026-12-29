import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { IoArrowBackOutline } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Encuentro Juvenil 2026 | Aristides Rodríguez",
  description:
    "Un encuentro para jóvenes donde compartimos juegos, naturaleza, conversaciones y momentos que inspiran.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function EventoJovenesPage() {
  return (
    <main className="max-w-[840px] mx-auto px-8 py-8 mt-16">
      <h1 className="max-w-[700px] mx-auto text-3xl font-bold text-neutral-800 dark:text-gray-100">
        Encuentro Juvenil 2026
      </h1>
      <div className="max-w-[700px] mx-auto space-y-4 mt-4 text-gray-600 dark:text-neutral-400">
        <p>
          Encuentro Juvenil 2026 es la landing page del evento anual del Grupo
          de Jóvenes de Santa Rosa: un espacio para compartir juegos,
          naturaleza, conversaciones y momentos que inspiran. Se realiza el 22
          de agosto de 2026, de 10:00 a 16:00, en el Instituto Villa Virginia.
        </p>
        <p>
          El sitio reúne toda la información del encuentro en un solo lugar:
        </p>
        <ul className="list-disc ml-6">
          <li>
            <strong>Experiencia:</strong> lo que se vive durante el día:
            comunidad, naturaleza, momentos y crecimiento.
          </li>
          <li>
            <strong>Información del evento:</strong> fecha, horario y lugar.
          </li>
          <li>
            <strong>Galería:</strong> momentos compartidos en encuentros
            anteriores.
          </li>
          <li>
            <strong>Registro:</strong> un botón directo a un formulario en línea
            para reservar tu lugar.
          </li>
        </ul>
        <p>Un espacio para crecer, conectar y compartir.</p>
      </div>

      {/* Banner del proyecto */}
      <div className="my-8 max-w-200 mx-auto">
        <Image
          src="/images/portada-evento-jovenes.webp"
          alt="Banner de Encuentro Juvenil 2026"
          width={900}
          height={600}
          quality={85}
          className="w-full h-auto rounded-lg shadow-md"
          sizes="(max-width: 1024px) 100vw, 800px"
          priority
        />
      </div>

      <div className="max-w-175 mx-auto text-gray-600 mt-4 space-y-4">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-gray-100">
          ¿Cómo nació este proyecto?
        </h2>
        <div className="dark:text-neutral-400 space-y-4">
          <p>
            Este proyecto nació como una colaboración voluntaria para el grupo
            de Jóvenes de Santa Rosa, con el objetivo de difundir su encuentro
            anual de una forma más cercana y visualmente atractiva.
          </p>
          <p>
            Buscaba que cualquier joven pudiera conocer la experiencia, resolver
            sus dudas y registrarse fácilmente desde el celular. Por eso el
            sitio tiene una identidad cálida y natural, secciones claras y un
            llamado a la acción visible en todo momento.
          </p>
          <p>
            Desarrollé el sitio con React, TypeScript y Tailwind CSS, cuidando
            la experiencia en dispositivos móviles y manteniendo una estructura
            de contenido fácil de actualizar para futuras ediciones del evento.
          </p>
        </div>
      </div>

      {/* Footer del proyecto */}
      <h2 className="max-w-175 mx-auto text-xl font-semibold text-neutral-900 dark:text-gray-100 mt-6 mb-2">
        Tecnologías usadas
      </h2>
      <ul className="max-w-175 mx-auto list-disc list-inside text-gray-600 dark:text-neutral-400">
        <li>React – Biblioteca para interfaces basadas en componentes.</li>
        <li>TypeScript – Tipado estático para un código más seguro.</li>
        <li>Tailwind CSS – Framework para diseño rápido y responsive.</li>
        <li>Vite – Entorno de desarrollo y empaquetado rápido.</li>
        <li>Vercel – Despliegue continuo e integración con Git.</li>
      </ul>

      {/* Sección de botones */}
      <div className="max-w-175 mx-auto flex flex-wrap gap-4 mt-6">
        <Link
          href="/proyectos"
          aria-label="Volver a la lista de proyectos"
          className="flex gap-2 items-center px-4 py-2 border border-neutral-900 text-neutral-900 dark:border-gray-100 dark:text-gray-100 dark:hover:bg-transparent rounded hover:bg-neutral-100 hover:scale-105 transition-all duration-300 ease-in-out"
        >
          <IoArrowBackOutline />
          Volver atrás
        </Link>

        <a
          href="https://github.com/arisrodriguez/evento-jovenes-santa-rosa-2026"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver en GitHub"
          className="flex gap-2 items-center px-4 py-2 bg-neutral-900 text-white rounded hover:bg-neutral-800 dark:bg-neutral-800 hover:scale-105 transition-all duration-300 ease-in-out"
        >
          <FaGithub className="text-lg" />
          Ver en GitHub
        </a>
        <a
          href="https://evento-jovenes-santa-rosa-2026.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver en Vercel"
          className="flex gap-2 items-center px-4 py-2 bg-neutral-900 text-white rounded hover:bg-neutral-800 dark:bg-neutral-800 hover:scale-105 transition-all duration-300 ease-in-out"
        >
          <FiArrowUpRight className="text-xl" />
          Ver en Vercel
        </a>
      </div>
    </main>
  );
}
