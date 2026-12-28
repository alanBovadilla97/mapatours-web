import Image from "next/image";
import Link from "next/link";
import {
  FACEBOOK_ICON,
  INSTAGRAM_ICON,
  MAP_PIN_ICON,
  SHARE_ICON,
} from "@/components/icons";
import { withBasePath } from "@/lib/basePath";
import { siteContentMaxWide, siteGutterX } from "@/lib/siteLayout";
import { SITE_MENU_LINKS } from "./siteMenuLinks";
import { SOCIAL_LINKS as SOCIAL_LINK_URLS } from "./socialLinks";

const SOCIAL_LINKS = [
  { ...SOCIAL_LINK_URLS[0], icon: FACEBOOK_ICON },
  { ...SOCIAL_LINK_URLS[1], icon: INSTAGRAM_ICON },
];

const LEGAL_LINKS = [
  { href: "#", label: "Términos y condiciones" },
  { href: "#", label: "Términos de uso" },
  { href: "#", label: "Privacidad" },
];

const ADDRESS_LINES = [
  "C. Independencia 210B",
  "Barrio Nuevo",
  "45402 Tonalá, Jalisco",
];

const MAPS_URL = "https://maps.app.goo.gl/VyhTgPyk2acwd8NV9";

const columnLabelClassName =
  "text-xs font-medium uppercase tracking-[0.2em] text-white/50";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[3rem_3rem]">
      <div
        className={`${siteGutterX} ${siteContentMaxWide} py-12 md:py-16 xl:py-20`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-16">
          <div className="lg:col-span-6 xl:col-span-5">
            <Link
              href="/"
              className="inline-flex transition-opacity hover:opacity-90"
            >
              <Image
                src={withBasePath("/images/mapatours-wordmark-light@2x.png")}
                alt="Mapa Tours"
                width={630}
                height={72}
                className="h-8 w-auto md:h-9"
              />
            </Link>

            <address className="mt-10 not-italic">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir dirección en Google Maps"
                className="group block max-w-sm transition-colors hover:text-white"
              >
                <p
                  className={`flex items-center gap-2 ${columnLabelClassName} group-hover:text-white/80`}
                >
                  <img
                    src={withBasePath(MAP_PIN_ICON)}
                    alt=""
                    aria-hidden
                    className="h-4 w-4 opacity-70 group-hover:opacity-100"
                  />
                  Dirección
                </p>
                <div className="mt-4 space-y-1 text-sm text-white/90 group-hover:text-white">
                  {ADDRESS_LINES.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="mt-4 text-xs font-medium text-white/60 underline-offset-4 group-hover:text-white group-hover:underline">
                  Cómo llegar
                </p>
              </a>
            </address>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <nav aria-label="Compañía">
              <p className={columnLabelClassName}>Compañía</p>
              <ul className="mt-4 space-y-2.5">
                {SITE_MENU_LINKS.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/90 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Enlaces legales">
              <p className={columnLabelClassName}>Legal</p>
              <ul className="mt-4 space-y-2.5">
                {LEGAL_LINKS.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/90 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="relative mt-14 flex flex-col-reverse gap-8 border-t border-white/10 pt-8 md:min-h-10 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/60">© {year} Mapa Tours</p>

          <section
            aria-label="Redes sociales"
            className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
          >
            <p
              className={`mb-3 flex items-center justify-center gap-2 md:sr-only ${columnLabelClassName}`}
            >
              <img
                src={withBasePath(SHARE_ICON)}
                alt=""
                aria-hidden
                className="h-4 w-4 opacity-70"
              />
              Redes sociales
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 opacity-90 transition-opacity hover:opacity-100"
                  >
                    <img
                      src={withBasePath(icon)}
                      alt=""
                      aria-hidden
                      className="h-5 w-5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </footer>
  );
};

export default Footer;