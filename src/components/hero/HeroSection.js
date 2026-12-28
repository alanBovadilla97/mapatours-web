import Image from "next/image";
import HeroMedia from "./HeroMedia";
import { withBasePath } from "@/lib/basePath";
import { siteContentMax, siteGutterX } from "@/lib/siteLayout";

export const HERO_MEDIA_OVERLAY_CLASS =
  "bg-gradient-to-t from-black/95 via-black/40 to-black/55";

const HeroSection = ({
  mediaSrc,
  mediaAlt = "",
  mediaPoster,
  eyebrow,
  title,
  titleLogoSrc,
  tagline,
  children,
  overlayClassName = HERO_MEDIA_OVERLAY_CLASS,
}) => {
  return (
    <section className="relative flex min-h-[100dvh] min-h-screen w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <HeroMedia src={mediaSrc} alt={mediaAlt} poster={mediaPoster} />
      </div>

      <div
        className={`absolute inset-0 ${overlayClassName}`}
        aria-hidden="true"
      />

      <div
        className={`relative z-10 w-full text-center ${siteContentMax} ${siteGutterX} py-24 md:py-32 xl:py-40`}
      >
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-white/90 sm:text-sm">
            {eyebrow}
          </p>
        )}
        {titleLogoSrc ? (
          <h1 className="mt-3 sm:mt-4">
            <Image
              priority
              alt="Mapa Tours"
              width={630}
              height={72}
              src={withBasePath(titleLogoSrc)}
              className="mx-auto h-11 w-auto max-w-[min(100%,36rem)] object-contain px-2 sm:h-14 md:h-16 lg:h-20 xl:h-24"
            />
          </h1>
        ) : (
          title && (
            <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wide text-white sm:mt-4 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {title}
            </h1>
          )
        )}
        {tagline && (
          <p className="mx-auto mt-4 max-w-2xl text-xs font-medium uppercase tracking-[0.25em] text-white/90 sm:mt-5 sm:text-sm">
            {tagline}
          </p>
        )}
        {children}
      </div>
    </section>
  );
};

export default HeroSection;
