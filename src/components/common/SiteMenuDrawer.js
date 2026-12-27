"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_MEDIA_OVERLAY_CLASS } from "@/components/hero/HeroSection";
import { CLOSE_ICON } from "@/components/icons";
import { withBasePath } from "@/lib/basePath";
import { siteGutterX } from "@/lib/siteLayout";
import { SITE_MENU_LINKS } from "./siteMenuLinks";
import { OFFICE_PHONE } from "./contact";
import { SOCIAL_LINKS } from "./socialLinks";
const closeButtonClassName =
  "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-black/10 text-base font-medium text-stone-900 outline-none transition-opacity hover:opacity-90 focus:outline-none focus-visible:opacity-90 md:size-auto md:gap-3 md:px-4 md:py-2 md:text-white";

const SiteMenuDrawer = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col md:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
      id="site-menu-drawer"
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 ${siteGutterX}`}
      >
        <div className="flex h-16 items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`pointer-events-auto ${closeButtonClassName}`}
            aria-label="Cerrar menú"
          >
            <span className="md:hidden">
              <img
                src={withBasePath(CLOSE_ICON)}
                alt=""
                aria-hidden
                className="h-5 w-5"
              />
            </span>
            <span className="hidden md:inline">Cerrar</span>
          </button>
        </div>
      </div>

      <div
        className={`flex min-h-full w-full flex-col bg-stone-100 pb-8 pt-16 md:h-full md:w-1/2 md:min-h-0 md:pt-16 ${siteGutterX}`}
      >
        <nav
          className="flex flex-1 flex-col justify-center gap-2 pb-8 md:pb-0"
          aria-label="Secciones del sitio"
        >
          {SITE_MENU_LINKS.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              onClick={onClose}
              className="text-3xl font-semibold tracking-tight text-stone-900 transition-colors hover:text-stone-600 sm:text-4xl"
            >
              {label}
            </Link>
          ))}
        </nav>

        <footer className="mt-auto border-t border-stone-300/80 pt-6 pb-2">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-stone-700">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-stone-900 hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={OFFICE_PHONE.href}
              className="shrink-0 transition-colors hover:text-stone-900 hover:underline"
            >
              {OFFICE_PHONE.display}
            </a>
          </div>
        </footer>
      </div>

      <div className="relative hidden h-full w-1/2 overflow-hidden md:block">
        <Image
          src={withBasePath("/images/mapatours-menu-panel.jpg")}
          alt="Autobús Mapa Tours"
          fill
          sizes="50vw"
          className="object-cover object-center"
          priority
        />
        <div
          className={`absolute inset-0 ${HERO_MEDIA_OVERLAY_CLASS}`}
          aria-hidden
        />
      </div>
    </div>
  );
};

export default SiteMenuDrawer;