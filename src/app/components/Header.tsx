"use client";
import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { FiSun, FiMoon } from "react-icons/fi";
import { getStoredTheme, setStoredTheme } from "../lib/theme";

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export default function Header() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const savedTheme = getStoredTheme();

    if (savedTheme) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (getStoredTheme()) return;
      document.documentElement.classList.toggle("dark", e.matches);
      document.documentElement.style.colorScheme = e.matches ? "dark" : "light";
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", newDarkMode);
    document.documentElement.style.colorScheme = newDarkMode ? "dark" : "light";
    setStoredTheme(newDarkMode ? "dark" : "light");
  };

  const pathname = usePathname();
  const navItems = [
    { name: "Inicio", href: "/" },
    { name: "Sobre mí", href: "/sobre-mi" },
    { name: "Proyectos", href: "/proyectos" },
  ];

  return (
    <header className="w-full md:mt-6 px-4 md:px-6">
      <nav className="mx-auto flex max-w-[840px] justify-between items-center gap-3 px-4 py-3 md:px-6">
        {/* Logo solo visible en desktop */}
        <Link href="/" className="hidden md:block">
          <Image
            src="/images/logo-black.svg"
            alt="Logo a-r"
            width={25}
            height={25}
            className="block dark:hidden"
          />
          <Image
            src="/images/logo-white.svg"
            alt="Logo a-r"
            width={25}
            height={25}
            className="hidden dark:block"
          />
        </Link>

        {/* Navegación y botón separados */}
        <div className="flex flex-1 items-center justify-between md:justify-end gap-2">
          {/* Links de navegación */}
          <div className="flex gap-1 md:gap-4">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-base font-normal relative rounded-lg px-3 py-1.5 transition-colors duration-300 ease-in-out
                                ${
                                  isActive
                                    ? "bg-gray-100 text-gray-900 dark:bg-neutral-800 dark:text-gray-100"
                                    : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Botón Dark Mode */}
          <button
            type="button"
            className="h-8 w-8 md:ml-5 flex items-center justify-center cursor-pointer"
            onClick={toggleTheme}
            aria-label={
              isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
            }
            aria-pressed={isDark}
          >
            <FiMoon className="hidden text-gray-100 dark:block" />
            <FiSun className="block text-gray-900 dark:hidden" />
          </button>
        </div>
      </nav>
    </header>
  );
}
