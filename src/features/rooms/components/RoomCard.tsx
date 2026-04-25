import Image from "next/image";
import { Maximize2, Users, BedDouble, Accessibility } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Room } from "@/lib/schemas/room.schema";

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-soft border border-neutral-100 flex flex-col hover:shadow-float transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={room.imageUrl}
          alt={room.imageAlt}
          fill
          className="object-cover img-hover-zoom"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {room.accessibility && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm w-8 h-8 flex items-center justify-center rounded-full text-charcoal shadow-sm">
            <Accessibility size={14} />
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif text-xl text-charcoal mb-1">{room.name}</h3>
        <div className="text-sm font-medium text-charcoal mb-4">
          From ${room.pricePerNight.toLocaleString()}{" "}
          <span className="text-xs text-neutral-500 font-normal">/ night</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-500 mb-4">
          <span className="flex items-center gap-1.5">
            <Maximize2 size={12} /> {room.sqft} sq ft
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={12} /> {room.maxGuests} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <BedDouble size={12} /> {room.bedType}
          </span>
        </div>

        <p className="text-sm text-neutral-600 mb-6 flex-grow line-clamp-2">
          {room.description}
        </p>

        <div className="flex items-center gap-3 mt-auto">
          <Button variant="primary" size="sm" className="flex-1">
            Book
          </Button>
          <Button variant="ghost" size="sm" className="flex-1">
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}
