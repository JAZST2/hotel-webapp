import type { Metadata } from "next";
import { getRooms } from "@/features/rooms";
import { RoomGrid } from "@/features/rooms";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Discover our curated collection of sanctuaries — from Classic Superior Rooms to The Aura Penthouse.",
};

export default async function RoomsPage() {
  const rooms = await getRooms();

  return (
    <>
      {/* Page header */}
      <section className="pt-16 pb-12 px-6 lg:px-12 max-w-[1440px] mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
            Rooms &amp; Suites
          </h1>
          <p className="text-neutral-500 text-lg font-light">
            Discover our curated collection of sanctuaries, designed for
            absolute comfort and quiet luxury.
          </p>
        </div>
      </section>

      {/* Interactive grid (client component handles filters + state) */}
      <RoomGrid rooms={rooms} />
    </>
  );
}
