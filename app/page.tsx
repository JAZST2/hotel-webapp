import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingEngine } from "@/features/booking";
import { getRooms } from "@/features/rooms";
import { RoomCard } from "@/features/rooms";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "The Aura — A Sanctuary of Quiet Luxury",
  description:
    "Experience refined elegance and unparalleled tranquility in the heart of New York City at The Aura boutique hotel.",
};

export default async function HomePage() {
  const rooms = await getRooms();
  const previewRooms = rooms
    .filter((r) => r.category === "standard")
    .slice(0, 3);

  return (
    <>
      {/* Hero + Booking Engine */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/e8b4c8f7a1-a8ad87f33d94ccd620e0.png"
            alt="The Aura Hotel — luxury boutique hotel lobby, soft natural lighting, neutral tones"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Hero text */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-[-10vh]">
          <h1 className="font-serif text-5xl md:text-7xl text-white font-medium mb-6 drop-shadow-sm">
            A Sanctuary of Quiet Luxury
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light max-w-2xl mx-auto mb-12">
            Experience refined elegance and unparalleled tranquility in the
            heart of the city.
          </p>
        </div>

        {/* Booking engine overlay */}
        <div className="absolute bottom-12 left-0 right-0 z-20 px-6">
          <BookingEngine />
        </div>
      </section>

      {/* Rooms & Suites Preview */}
      <section className="py-24 bg-cream">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <SectionHeader
            eyebrow="Accommodations"
            heading="Refined Comfort"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/rooms"
              className="inline-flex items-center text-sm font-medium text-charcoal border border-charcoal px-8 py-3 rounded hover:bg-charcoal hover:text-white transition-colors"
            >
              View All Accommodations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
