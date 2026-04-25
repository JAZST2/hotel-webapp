import { SignatureRestaurant } from "./SignatureRestaurant";
import { DiningVenueCard } from "./DiningVenueCard";
import type { DiningVenue } from "@/lib/schemas/dining.schema";

interface DiningSectionProps {
  venues: DiningVenue[];
}

export function DiningSection({ venues }: DiningSectionProps) {
  const restaurant = venues.find((v) => v.type === "restaurant");
  const otherVenues = venues.filter((v) => v.type !== "restaurant");

  return (
    <div id="dining-section" className="scroll-mt-24">
      {restaurant && <SignatureRestaurant venue={restaurant} />}

      {otherVenues.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherVenues.map((venue) => (
                <DiningVenueCard key={venue.id} venue={venue} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
