import Image from "next/image";
import type { DiningVenue } from "@/lib/schemas/dining.schema";

interface DiningVenueCardProps {
  venue: DiningVenue;
}

export function DiningVenueCard({ venue }: DiningVenueCardProps) {
  return (
    <div className="group bg-white rounded-sm overflow-hidden shadow-soft border border-neutral-100">
      <div className="relative h-80 overflow-hidden">
        <Image
          src={venue.imageUrl}
          alt={venue.imageAlt}
          fill
          className="object-cover img-hover-zoom"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="p-10 text-center">
        <span className="text-xs uppercase tracking-wider font-semibold text-neutral-400 mb-3 block">
          {venue.subtitle}
        </span>
        <h3 className="font-serif text-2xl text-charcoal mb-4">{venue.name}</h3>
        <p className="text-sm text-neutral-600 mb-6">{venue.description}</p>
        <button className="text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-neutral-600 hover:border-neutral-600 transition-colors">
          {venue.ctaLabel}
        </button>
      </div>
    </div>
  );
}
