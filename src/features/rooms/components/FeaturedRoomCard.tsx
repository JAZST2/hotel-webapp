import Image from "next/image";
import { Maximize2, Users, BedDouble } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Room } from "@/lib/schemas/room.schema";

interface FeaturedRoomCardProps {
  room: Room;
}

export function FeaturedRoomCard({ room }: FeaturedRoomCardProps) {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-soft border border-neutral-100 flex flex-col hover:shadow-float transition-all duration-300">
      <div className="relative h-80 overflow-hidden">
        <Image
          src={room.imageUrl}
          alt={room.imageAlt}
          fill
          className="object-cover img-hover-zoom"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        {room.badge && (
          <div className="absolute top-4 left-4">
            <Badge label={room.badge} />
          </div>
        )}
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-serif text-2xl text-charcoal">{room.name}</h3>
          <span className="text-lg font-medium text-charcoal whitespace-nowrap pl-4">
            ${room.pricePerNight.toLocaleString()}{" "}
            <span className="text-xs text-neutral-500 font-normal">/ night</span>
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-neutral-500 mb-6 flex-wrap">
          <span className="flex items-center gap-1.5">
            <Maximize2 size={13} /> {room.sqft} sq ft
          </span>
          <span className="w-1 h-1 rounded-full bg-neutral-300" />
          <span className="flex items-center gap-1.5">
            <Users size={13} /> Up to {room.maxGuests} Guests
          </span>
          <span className="w-1 h-1 rounded-full bg-neutral-300" />
          <span className="flex items-center gap-1.5">
            <BedDouble size={13} /> {room.bedType}
          </span>
        </div>

        <p className="text-sm text-neutral-600 mb-8 flex-grow">
          {room.description}
        </p>

        <div className="flex items-center gap-4 mt-auto">
          <Button variant="primary" className="flex-1">
            Book Now
          </Button>
          <Button variant="outline" className="flex-1">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}
