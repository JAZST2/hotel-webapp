import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { DiningVenue } from "@/lib/schemas/dining.schema";

interface SignatureRestaurantProps {
  venue: DiningVenue;
}

export function SignatureRestaurant({ venue }: SignatureRestaurantProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-4 block">
              {venue.subtitle}
            </span>
            <h2 className="font-serif text-4xl text-charcoal mb-6">
              {venue.name}
            </h2>
            <p className="text-neutral-600 text-base leading-relaxed mb-8">
              {venue.description}
            </p>

            {(venue.hours || venue.dressCode) && (
              <div className="grid grid-cols-2 gap-8 mb-10 border-t border-b border-neutral-100 py-6">
                {venue.hours && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-400 mb-2">
                      Hours
                    </h4>
                    <p className="text-sm text-charcoal">{venue.hours}</p>
                  </div>
                )}
                {venue.dressCode && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-400 mb-2">
                      Dress Code
                    </h4>
                    <p className="text-sm text-charcoal">{venue.dressCode}</p>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-4">
              <Button variant="primary" size="lg">
                {venue.ctaLabel}
              </Button>
              <Button variant="ghost" size="lg">
                View Menu
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative h-[600px] overflow-hidden rounded-sm shadow-soft">
              <Image
                src={venue.imageUrl}
                alt={venue.imageAlt}
                fill
                className="object-cover img-hover-zoom"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
