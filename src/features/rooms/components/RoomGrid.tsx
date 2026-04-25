"use client";

import { useState } from "react";
import { RoomCard } from "./RoomCard";
import { FeaturedRoomCard } from "./FeaturedRoomCard";
import { RoomFilterBar } from "./RoomFilterBar";
import { useRoomFilters } from "../hooks/useRoomFilters";
import { Button } from "@/components/ui/Button";
import type { Room } from "@/lib/schemas/room.schema";

interface RoomGridProps {
  rooms: Room[];
}

const INITIAL_LOAD = 6;
const LOAD_MORE_COUNT = 3;

export function RoomGrid({ rooms }: RoomGridProps) {
  const { filters, setFilters, featuredRooms, standardRooms, filteredRooms } =
    useRoomFilters(rooms);
  const [visibleCount, setVisibleCount] = useState(INITIAL_LOAD);

  const visibleStandard = standardRooms.slice(0, visibleCount);
  const hasMore = visibleCount < standardRooms.length;

  return (
    <>
      <RoomFilterBar
        totalCount={filteredRooms.length}
        filters={filters}
        onFilterChange={setFilters}
      />

      <section className="py-12 bg-cream">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {/* Featured suites */}
          {featuredRooms.length > 0 && (
            <div className="mb-16">
              <h2 className="font-serif text-2xl text-charcoal mb-8 border-b border-neutral-200 pb-4">
                Featured Suites
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredRooms.map((room) => (
                  <FeaturedRoomCard key={room.id} room={room} />
                ))}
              </div>
            </div>
          )}

          {/* Standard rooms */}
          {visibleStandard.length > 0 && (
            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-8 border-b border-neutral-200 pb-4">
                Standard &amp; Premium Rooms
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visibleStandard.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {filteredRooms.length === 0 && (
            <div className="text-center py-20 text-neutral-500">
              <p className="font-serif text-2xl mb-2">No rooms match your filters</p>
              <p className="text-sm">Try adjusting your criteria.</p>
            </div>
          )}

          {/* Load more */}
          {hasMore && (
            <div className="text-center mt-12">
              <Button
                variant="ghost"
                onClick={() =>
                  setVisibleCount((prev) => prev + LOAD_MORE_COUNT)
                }
              >
                Load More Rooms
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
