import Image from "next/image";

interface SpaImage {
  url: string;
  alt: string;
}

interface SpaIntroProps {
  images: SpaImage[];
}

export function SpaIntro({ images }: SpaIntroProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
        <span className="text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-4 block">
          Holistic Sanctuary
        </span>
        <h2 className="font-serif text-4xl text-charcoal mb-6">The Aura Spa</h2>
        <p className="text-neutral-600 text-base leading-relaxed max-w-3xl mx-auto mb-16">
          A serene retreat dedicated to restoring balance. Our therapies draw
          from ancient traditions and modern science, utilizing botanical
          ingredients to rejuvenate mind, body, and spirit.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative h-[400px] overflow-hidden rounded-sm shadow-soft group ${
                i === 1 ? "md:-translate-y-8" : ""
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt}
                fill
                className="object-cover img-hover-zoom"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
