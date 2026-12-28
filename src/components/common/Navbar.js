"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { withBasePath } from "@/lib/basePath";
import { siteGutterX } from "@/lib/siteLayout";
import { Phone } from "lucide-react";
import { OFFICE_PHONE } from "./contact";
import SiteMenuDrawer from "./SiteMenuDrawer";
import WhatsAppButton from "./WhatsAppButton";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navClassName = isHome
    ? "fixed w-full z-20 bg-transparent"
    : "fixed w-full z-20 bg-white shadow-md";
  const wordmarkSrc = isHome
    ? "/images/mapatours-wordmark-light@2x.png"
    : "/images/mapatours-wordmark-dark@2x.png";
  const headerActionClassName = isHome
    ? "text-white hover:opacity-90"
    : "text-stone-900 hover:text-stone-600";

  return (
    <>
      <nav className={navClassName}>
        <div className={siteGutterX}>
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              className="inline-flex min-w-0 max-w-[46%] shrink items-center transition-opacity hover:opacity-90 sm:max-w-none sm:shrink-0"
            >
              <Image
                src={withBasePath(wordmarkSrc)}
                alt="Mapa Tours"
                width={630}
                height={72}
                className="h-6 w-auto object-contain object-left sm:h-7 md:h-9"
                priority
              />
            </Link>

            <div className="flex shrink-0 items-center gap-4 md:gap-6">
              <WhatsAppButton />

              <a
                href={OFFICE_PHONE.href}
                className={`hidden h-10 shrink-0 items-center gap-2 rounded-full border-0 bg-black/10 px-4 text-sm font-medium tracking-wide outline-none transition-opacity hover:opacity-90 focus-visible:opacity-90 sm:inline-flex ${headerActionClassName}`}
              >
                <Phone className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
                <span>{OFFICE_PHONE.display}</span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className={`inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-black/10 text-base font-medium outline-none transition-opacity focus:outline-none focus-visible:opacity-90 md:size-auto md:gap-3 md:px-4 md:py-2 ${headerActionClassName}`}
                aria-expanded={menuOpen}
                aria-controls="site-menu-drawer"
                aria-label="Abrir menú"
              >
                <span className="hidden md:inline">Menú</span>
                <span
                  className="flex w-5 flex-col items-center gap-1.5 md:items-end"
                  aria-hidden
                >
                  <span className="h-px w-5 bg-current" />
                  <span className="h-px w-3 bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <SiteMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;