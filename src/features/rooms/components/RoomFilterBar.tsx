"use client";

import { SlidersHorizontal, ChevronDown } from "lucide-react";
import type { RoomFilterParams } from "../types";

interface RoomFilterBarProps {
  totalCount: number;
  filters: RoomFilterParams;
  onFilterChange: (filters: RoomFilterParams) => void;
}

export function RoomFilterBar({
  totalCount,
  filters,
  onFilterChange,
}: RoomFilterBarProps) {
  return (
    <div className="sticky top-20 z-40 bg-cream border-y border-neutral-200 py-4">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Filter pills */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-full text-sm text-charcoal hover:border-charcoal transition-colors bg-white">
            <SlidersHorizontal size={14} className="text-neutral-400" />
            All Filters
          </button>

          <div className="hidden md:flex items-center gap-2">
            {(["Room Type", "Bed", "View", "Accessibility"] as const).map(
              (label) => (
                <button
                  key={label}
                  className="flex items-center gap-1 px-4 py-2 border border-neutral-200 rounded-full text-sm text-neutral-600 hover:border-neutral-300 cursor-pointer bg-white transition-colors"
                >
                  {label}
                  <ChevronDown size={12} className="text-neutral-400 ml-1" />
                </button>
              ),
            )}
          </div>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <span className="text-sm text-neutral-500">
            Showing {totalCount} Room{totalCount !== 1 ? "s" : ""}
          </span>
          <div className="relative">
            <select
              value={filters.sortBy ?? "recommended"}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  sortBy: e.target.value as RoomFilterParams["sortBy"],
                })
              }
              className="appearance-none bg-transparent border-none text-sm font-medium text-charcoal pr-6 cursor-pointer focus:ring-0 outline-none"
            >
              <option value="recommended">Sort by: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="size-desc">Size: Largest First</option>
            </select>
            <ChevronDown
              size={12}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
