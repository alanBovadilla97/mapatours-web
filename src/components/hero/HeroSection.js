import HeroMedia from "./HeroMedia";

const HeroSection = ({
  mediaSrc,
  mediaAlt = "",
  mediaPoster,
  eyebrow,
  title,
  tagline,
  children,
  overlayClassName =
    "bg-gradient-to-t from-black/95 via-black/40 to-black/55",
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

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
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
