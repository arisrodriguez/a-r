"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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

function applyTheme(isDark: boolean) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  });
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
      applyTheme(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !document.documentElement.classList.contains("dark");
    applyTheme(newDarkMode);
    setStoredTheme(newDarkMode ? "dark" : "light");
  };

  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);
  const [pill, setPill] = useState<{
    x: number;
    width: number;
    duration: number;
    easing: string;
  } | null>(null);

  const updatePill = useCallback(() => {
    const list = listRef.current;
    const link = activeLinkRef.current;
    if (!list || !link) return;

    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const next = {
      x: linkRect.left - listRect.left,
      width: linkRect.width,
    };

    setPill((prev) => {
      if (
        prev &&
        Math.abs(prev.x - next.x) < 0.5 &&
        Math.abs(prev.width - next.width) < 0.5
      ) {
        return prev;
      }

      // Saltos cortos: 500ms. Saltos largos (extremo a extremo): ~630ms.
      const distance = prev ? Math.abs(next.x - prev.x) : 0;
      const duration = prev
        ? Math.min(700, Math.round(500 + Math.max(0, distance - 100) * 1.5))
        : 500;
      const easing =
        distance > 140
          ? "cubic-bezier(0.4, 0, 0.2, 1)"
          : "cubic-bezier(0.32, 0.72, 0, 1)";

      return { ...next, duration, easing };
    });
  }, []);

  useEffect(() => {
    updatePill();

    const observer = new ResizeObserver(updatePill);
    if (listRef.current) observer.observe(listRef.current);
    if (activeLinkRef.current) observer.observe(activeLinkRef.current);
    window.addEventListener("resize", updatePill);
    document.fonts?.ready.then(() => updatePill()).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePill);
    };
  }, [pathname, updatePill]);

  const navItems = [
    { name: "Inicio", href: "/" },
    { name: "Sobre mí", href: "/sobre-mi" },
    { name: "Proyectos", href: "/proyectos" },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-neutral-900 focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-accent dark:focus:bg-neutral-800 dark:focus:text-neutral-100"
      >
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-50 w-full bg-page/80 backdrop-blur-md">
        <nav
          aria-label="Principal"
          className="relative mx-auto flex max-w-210 items-center justify-between px-8 py-2.5 md:justify-center md:px-6 md:py-3"
        >
          {/* Logo solo visible en desktop */}
          <Link
            href="/"
            aria-label="Inicio"
            className="absolute top-1/2 left-4 hidden -translate-y-1/2 md:left-6 md:block"
          >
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

          {/* Links de navegación centrados */}
          <ul
            ref={listRef}
            className="relative flex items-center justify-center gap-0.5 sm:gap-1 md:gap-4"
          >
            {pill && (
              <span
                aria-hidden="true"
                style={{
                  width: pill.width,
                  transform: `translate3d(${pill.x}px, 0, 0)`,
                  transitionDuration: `${pill.duration}ms`,
                  transitionTimingFunction: pill.easing,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 z-0 rounded-lg border border-neutral-200/80 bg-neutral-200/70 transition-[transform,width] motion-reduce:transition-none dark:border-neutral-700/70 dark:bg-neutral-800"
              />
            )}
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <li key={item.href}>
                  <Link
                    ref={isActive ? activeLinkRef : undefined}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative z-10 flex items-center rounded-lg px-2 py-1.5 text-base font-medium whitespace-nowrap transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-2.5 md:px-3 ${
                      isActive
                        ? "text-neutral-900 dark:text-neutral-50"
                        : "text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800/60 dark:hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Botón Dark Mode */}
          <button
            type="button"
            className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 after:absolute after:-inset-1 after:content-[''] hover:bg-neutral-200/60 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:absolute md:top-1/2 md:right-6 md:-translate-y-1/2 dark:text-neutral-200 dark:hover:bg-neutral-800/70 dark:hover:text-white"
            onClick={toggleTheme}
            aria-label={
              isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
            }
            aria-pressed={isDark}
          >
            <FiMoon
              aria-hidden="true"
              className="hidden size-4.5 dark:block"
            />
            <FiSun
              aria-hidden="true"
              className="block size-4.5 dark:hidden"
            />
          </button>
        </nav>
      </header>
    </>
  );
}
