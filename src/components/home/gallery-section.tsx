import Image from "next/image";
import { Reveal } from "@/components/widgets/reveal";
import { Badge } from "@/components/ui/badge";

const images = [
  { src: "/images/plage.jpg", alt: "Vue du littoral sénégalais", caption: "Le littoral" },
  { src: "/images/marche.jpg", alt: "Espaces de marché en milieu urbain", caption: "Les espaces publics" },
  { src: "/images/ecole.jpg", alt: "Équipements éducatifs en milieu scolaire", caption: "L'éducation" },
  { src: "/images/sante.jpg", alt: "Structures et activités de santé communautaire", caption: "La santé" },
  { src: "/images/femmes.jpg", alt: "Dynamique citoyenne et active des femmes", caption: "Les femmes" },
  { src: "/images/culture.jpg", alt: "Éléments de culture et de vie locale", caption: "La culture" },
];

export function GallerySection() {
  return (
    <section className="relative overflow-hidden bg-sand-50 py-20">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="container-site relative">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="section-label">Malika en images</p>
            <h2 className="section-title">Un aperçu du territoire et de la vie locale</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {images.map((img, i) => (
            <Reveal key={img.src} delay={i * 60}>
              <figure className="group relative aspect-square overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-1 p-3 transition-transform duration-300 group-hover:translate-y-0">
                  <span className="flex items-center gap-1.5 text-sm font-bold text-white drop-shadow">
                    <span className="h-1 w-4 rounded-full bg-accent" />
                    {img.caption}
                  </span>
                </div>
                {/* Zoom indicator */}
                <span className="absolute right-3 top-3 flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <Badge tone="gray" className="text-[11px]">
            Photos d&apos;illustration — les visuels officiels seront publiés par la municipalité
          </Badge>
        </Reveal>
      </div>
    </section>
  );
}