import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { IoArrowBackOutline } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Jóvenes de Santa Rosa | Aristides Rodríguez",
  description:
    "Un espacio para encontrarnos, desarrollar nuestras capacidades y aportar a la comunidad a través del aprendizaje, la música y el servicio.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function WebJsrPage() {
  return (
    <main className="max-w-210 mx-auto px-8 py-8 mt-16">
      <h1 className="max-w-175 mx-auto text-3xl font-bold text-neutral-800 dark:text-gray-100">
        Jóvenes de Santa Rosa
      </h1>
      <div className="max-w-175 mx-auto space-y-4 mt-4 text-gray-600 dark:text-neutral-400">
        <p>
          Jóvenes de Santa Rosa es un espacio para encontrarnos, desarrollar
          nuestras capacidades y aportar a la comunidad a través del
          aprendizaje, la música y el servicio. Creemos en el potencial de la
          juventud para aprender, crear y contribuir, por eso nos reunimos para
          fortalecer vínculos, expresar nuestras ideas y poner nuestras
          capacidades al servicio de los demás.
        </p>
        <p>
          El sitio reúne dos espacios pensados para compartir y crecer en
          comunidad:
        </p>
        <ul className="list-disc ml-6">
          <li>
            <strong>Cancionero:</strong> 8 canciones para compartir, cantar y
            llevar la inspiración a cada encuentro.
          </li>
          <li>
            <strong>Conversatorio:</strong> ideas y temas para conocernos mejor
            y aprender a través del diálogo.
          </li>
        </ul>
        <p>Un espacio para crecer, compartir y servir.</p>
      </div>

      {/* Banner del proyecto */}
      <div className="my-8 max-w-200 mx-auto">
        <Image
          src="/images/portada-web-jsr.webp"
          alt="Banner de Jóvenes de Santa Rosa"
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
            Este proyecto nació del deseo de crear un espacio digital propio
            para la comunidad de Jóvenes de Santa Rosa, donde sus integrantes
            pudieran encontrar reunidas las canciones y los temas de
            conversación que acompañan cada encuentro.
          </p>
          <p>
            La idea fue construir un sitio claro, cercano y fácil de navegar,
            que reflejara la identidad de la comunidad: un lugar para aprender,
            compartir y servir. Por eso el diseño utiliza colores cálidos y
            elementos sencillos que invitan a recorrer el cancionero y los
            conversatorios con calma.
          </p>
          <p>
            Desarrollé el sitio con Next.js, React y Tailwind CSS, cuidando la
            experiencia en dispositivos móviles y manteniendo una estructura de
            contenido fácil de actualizar para seguir sumando canciones y temas
            con el tiempo.
          </p>
          <p>
            Más allá del desarrollo, este proyecto representa mi interés por
            poner la tecnología al servicio de la comunidad y de las iniciativas
            que buscan generar espacios de aprendizaje, diálogo y servicio.
          </p>
        </div>
      </div>

      {/* Footer del proyecto */}
      <h2 className="max-w-175 mx-auto text-xl font-semibold text-neutral-900 dark:text-gray-100 mt-6 mb-2">
        Tecnologías usadas
      </h2>
      <ul className="max-w-175 mx-auto list-disc list-inside text-gray-600 dark:text-neutral-400">
        <li>
          Next.js – Framework de React para rutas automáticas y alto
          rendimiento.
        </li>
        <li>React – Biblioteca para interfaces basadas en componentes.</li>
        <li>Tailwind CSS – Framework para diseño rápido y responsive.</li>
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
          Volver atras
        </Link>

        {/* Nota: el repositorio debe ser público para que este enlace funcione */}
        <a
          href="https://github.com/arisrodriguez/web-jsr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver en GitHub"
          className="flex gap-2 items-center px-4 py-2 bg-neutral-900 text-white rounded hover:bg-neutral-800 dark:bg-neutral-800 hover:scale-105 transition-all duration-300 ease-in-out"
        >
          <FaGithub className="text-lg" />
          Ver en GitHub
        </a>
        <a
          href="https://web-jsr.vercel.app/"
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
