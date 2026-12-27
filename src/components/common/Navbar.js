"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { withBasePath } from "@/lib/basePath";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/zona-de-servicio", label: "Zona de servicio" },
  { href: "#", label: "Catalogo" },
  { href: "#", label: "Contacto" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navClassName = isHome
    ? "fixed w-full z-20 bg-transparent"
    : "fixed w-full z-20 bg-white shadow-md";
  const wordmarkSrc = isHome
    ? "/images/mapatours-wordmark-light@2x.png"
    : "/images/mapatours-wordmark-dark@2x.png";
  const linkClassName = isHome
    ? "text-white/90 hover:text-white transition-colors"
    : "text-gray-700 hover:text-blue-600 transition-colors";
  const menuButtonClassName = isHome
    ? "text-white focus:outline-none"
    : "text-gray-800 focus:outline-none";
  const mobileMenuClassName = isHome
    ? "md:hidden px-4 pb-4 space-y-2 bg-black/80 backdrop-blur-sm"
    : "md:hidden px-4 pb-4 space-y-2 bg-white shadow";

  return (
    <nav className={navClassName}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <Image
              src={withBasePath(wordmarkSrc)}
              alt="Mapa Tours"
              width={630}
              height={72}
              className="h-8 w-auto sm:h-9"
              priority
            />
          </Link>
          <div className="hidden space-x-8 md:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={label} href={href} className={linkClassName}>
                {label}
              </Link>
            ))}
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={menuButtonClassName}
              aria-expanded={isOpen}
              aria-label="Abrir menú"
            >
              ☰
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className={mobileMenuClassName}>
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className={`block ${linkClassName}`}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
