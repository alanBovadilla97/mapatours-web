import HeroMedia from "./HeroMedia";
import { siteContentMax, siteGutterX } from "@/lib/siteLayout";

export const HERO_MEDIA_OVERLAY_CLASS =
  "bg-gradient-to-t from-black/95 via-black/40 to-black/55";

const HeroSection = ({
  mediaSrc,
  mediaAlt = "",
  mediaPoster,
  eyebrow,
  title,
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
        {title && (
          <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wide text-white sm:mt-4 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            {title}
          </h1>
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
