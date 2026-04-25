"use client";

import { useState, useMemo } from "react";
import type { Room } from "@/lib/schemas/room.schema";
import type { RoomFilterParams } from "../types";

export function useRoomFilters(rooms: Room[]) {
  const [filters, setFilters] = useState<RoomFilterParams>({
    type: "all",
    accessibility: false,
    sortBy: "recommended",
  });

  const filteredRooms = useMemo(() => {
    let result = [...rooms];

    if (filters.type && filters.type !== "all") {
      result = result.filter((r) => r.category === filters.type);
    }

    if (filters.accessibility) {
      result = result.filter((r) => r.accessibility);
    }

    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case "price-desc":
        result.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case "size-desc":
        result.sort((a, b) => b.sqft - a.sqft);
        break;
    }

    return result;
  }, [rooms, filters]);

  const featuredRooms = useMemo(
    () => filteredRooms.filter((r) => r.category === "featured"),
    [filteredRooms],
  );

  const standardRooms = useMemo(
    () => filteredRooms.filter((r) => r.category === "standard"),
    [filteredRooms],
  );

  return { filters, setFilters, filteredRooms, featuredRooms, standardRooms };
}
