import HeroSection from "@/components/hero/HeroSection";

const HERO = {
  mediaSrc: "/images/mapa_tours_bus_01.png",
  mediaAlt: "Autobús Mapa Tours en carretera",
  mediaPoster: undefined,
  eyebrow: "Agencia de viajes",
  title: "Mapa Tours",
  titleLogoSrc: "/images/mapatours-wordmark-light@2x.png",
  tagline: "Transporte grupal confiable en toda la República Mexicana",
};

const Home = () => {
  return (
    <HeroSection
      mediaSrc={HERO.mediaSrc}
      mediaAlt={HERO.mediaAlt}
      mediaPoster={HERO.mediaPoster}
      eyebrow={HERO.eyebrow}
      title={HERO.title}
      titleLogoSrc={HERO.titleLogoSrc}
      tagline={HERO.tagline}
    />
  );
};

export default Home;
