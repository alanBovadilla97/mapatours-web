import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/AgencyMap",
    icon: (
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.65 9.13 8.43 9.9v-7H7.9v-2.9h2.53V9.85c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.19 2.23.19v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34v7c4.78-.77 8.43-4.91 8.43-9.9z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mapa_tours",
    icon: (
      <>
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zm6.25-.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
      </>
    ),
  },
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
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section aria-label="Redes sociales">
          <p className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current"
              aria-hidden="true"
            >
              <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
            </svg>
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
                  className="inline-flex text-white/90 transition-colors hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-current"
                    aria-hidden="true"
                  >
                    {icon}
                  </svg>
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
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5z" />
              </svg>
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
