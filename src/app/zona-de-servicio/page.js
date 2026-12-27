import Image from "next/image";
import PageMain from "@/components/layout/PageMain";
import MexicoMap from "@/components/service-area/MexicoMap";
import { siteSectionGap } from "@/lib/siteLayout";

export const metadata = {
  title: "Zona de servicio | MapaTours",
  description:
    "Conoce las zonas donde MapaTours ofrece renta de autobuses en la República Mexicana.",
};

const AREAS_POPULARES = [
  {
    nombre: "Ciudad de México",
    imagen: "https://images.unsplash.com/photo-1756662535685-5a1a83baee97?w=800&q=80",
    alt: "Vista de Paseo de la Reforma y Chapultepec, Ciudad de México",
  },
  {
    nombre: "Guadalajara",
    imagen: "https://images.unsplash.com/photo-1565670105658-ea35d27f7de7?w=800&q=80",
    alt: "Fuente y skyline de Guadalajara, Jalisco",
  },
  {
    nombre: "Monterrey",
    imagen: "https://images.unsplash.com/photo-1561158250-01426799e9e0?w=800&q=80",
    alt: "Vista aérea de Monterrey, Nuevo León",
  },
  {
    nombre: "Cancún",
    imagen: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=800&q=80",
    alt: "Playa y zona hotelera de Cancún, Quintana Roo",
  },
  {
    nombre: "Puebla",
    imagen: "https://images.unsplash.com/photo-1653661279002-692227e35f0f?w=800&q=80",
    alt: "Callejón del color en el centro de Puebla",
  },
  {
    nombre: "Querétaro",
    imagen: "https://images.unsplash.com/photo-1641779278597-70fd92bc2dec?w=800&q=80",
    alt: "Paseo Querétaro y torre del reloj, Santiago de Querétaro",
  },
];

export default function ZonaDeServicioPage() {
  return (
    <PageMain>
      <div className={siteSectionGap}>
        <header>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Zona de servicio
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            MapaTours ofrece una forma sencilla de reservar autobuses de calidad
            y confiables en toda la República Mexicana. Selecciona un estado en
            el mapa para más información.
          </p>
        </header>

        <section aria-labelledby="mapa-mexico">
          <h2 id="mapa-mexico" className="sr-only">
            Mapa de cobertura en México
          </h2>
          <MexicoMap />
        </section>

        <section
          className="border-t border-gray-200 pt-12 md:pt-16 dark:border-gray-700"
          aria-labelledby="areas-populares"
        >
          <h2
            id="areas-populares"
            className="text-2xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Áreas populares
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AREAS_POPULARES.map((area) => (
              <article
                key={area.nombre}
                className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
                  <Image
                    src={area.imagen}
                    alt={area.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {area.nombre}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageMain>
  );
}
