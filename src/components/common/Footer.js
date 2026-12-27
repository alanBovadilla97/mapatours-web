import Image from "next/image";
import Link from "next/link";
import {
  FACEBOOK_ICON,
  INSTAGRAM_ICON,
  MAP_PIN_ICON,
  SHARE_ICON,
} from "@/components/icons";
import { withBasePath } from "@/lib/basePath";
import { siteGutterX } from "@/lib/siteLayout";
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
  "La Quinta Catalina",
  "45410 Tonalá, Jalisco",
];

const MAPS_URL = "https://maps.app.goo.gl/VyhTgPyk2acwd8NV9";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className={`${siteGutterX} py-12 md:py-16 xl:py-20`}>
        <section aria-label="Redes sociales">
          <p className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
            <img
              src={withBasePath(SHARE_ICON)}
              alt=""
              aria-hidden
              className="h-4 w-4 opacity-70"
            />
            Redes sociales
          </p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-6">
            {SOCIAL_LINKS.map(({ label, href, icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex opacity-90 transition-opacity hover:opacity-100"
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

        <address className="mt-8 not-italic">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir dirección en Google Maps"
            className="group mx-auto block max-w-xs transition-colors hover:text-white"
          >
            <p className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/70 group-hover:text-white">
              <img
                src={withBasePath(MAP_PIN_ICON)}
                alt=""
                aria-hidden
                className="h-4 w-4 opacity-70 group-hover:opacity-100"
              />
              Dirección
            </p>
            <div className="mt-3 space-y-1 text-center text-sm text-white/90 group-hover:text-white">
              {ADDRESS_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-3 text-center text-xs font-medium text-white/60 underline-offset-4 group-hover:text-white group-hover:underline">
              Cómo llegar
            </p>
          </a>
        </address>

        <nav
          aria-label="Enlaces legales"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/90"
        >
          {LEGAL_LINKS.map(({ href, label }, index) => (
            <span key={label} className="inline-flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="text-white/50">
                  |
                </span>
              )}
              <Link
                href={href}
                className="transition-colors hover:text-white hover:underline"
              >
                {label}
              </Link>
            </span>
          ))}
        </nav>

        <div className="mt-10 flex flex-col items-center gap-2">
          <Link
            href="/"
            className="inline-flex transition-opacity hover:opacity-90"
          >
            <Image
              src={withBasePath("/images/mapatours-wordmark-light@2x.png")}
              alt="Mapa Tours"
              width={630}
              height={72}
              className="h-9 w-auto"
            />
          </Link>
          <p className="text-sm text-white/90">© {year} Mapa Tours</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
