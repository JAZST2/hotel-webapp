export type { Room, RoomCategory } from "@/lib/schemas/room.schema";

export interface RoomFilterParams {
  type?: "all" | "featured" | "standard";
  bed?: string;
  view?: string;
  accessibility?: boolean;
  sortBy?: "recommended" | "price-asc" | "price-desc" | "size-desc";
}
