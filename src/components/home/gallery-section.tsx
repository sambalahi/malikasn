import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight } from "@/components/icons";

const images = [
  {
    src: "/images/plage.jpg",
    alt: "Vue du littoral de Malika",
    caption: "Le littoral",
  },
  {
    src: "/images/marche.jpg",
    alt: "Espaces de marché en milieu urbain",
    caption: "Les espaces publics",
  },
  {
    src: "/images/ecole.jpg",
    alt: "Équipements éducatifs en milieu scolaire",
    caption: "L'éducation",
  },
  {
    src: "/images/sante.jpg",
    alt: "Structures et activités de santé communautaire",
    caption: "La santé",
  },
  {
    src: "/images/femmes.jpg",
    alt: "Dynamique citoyenne et active des femmes",
    caption: "Les femmes",
  },
  {
    src: "/images/culture.jpg",
    alt: "Activités culturelles de la commune",
    caption: "La culture",
  },
];

export function GallerySection() {
  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Malika en images</p>
              <h2 className="section-title">Un aperçu du territoire</h2>
              <p className="section-subtitle">
                Entre littoral, quartiers vivants et initiatives locales,
                découvrez les visages de la commune.
              </p>
            </div>
            <Link href="/decouvrir-malika" className="btn-outline shrink-0">
              Découvrir Malika
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map((img, i) => (
            <Reveal key={img.src} delay={Math.min(i * 60, 240)}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-950/70 via-night-950/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <span className="text-sm font-bold text-white">
                    {img.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
