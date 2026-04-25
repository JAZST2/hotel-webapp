import { RoomsResponseSchema } from "@/lib/schemas/room.schema";
import type { Room } from "@/lib/schemas/room.schema";
import { apiClient } from "@/lib/api-client";

const USE_MOCKS =
  process.env.NEXT_PUBLIC_USE_MOCKS === "true" ||
  !process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getRooms(): Promise<Room[]> {
  if (USE_MOCKS) {
    const data = await import("@/mocks/rooms.json");
    return RoomsResponseSchema.parse(data.default);
  }

  const data = await apiClient.get<unknown>("/rooms");
  return RoomsResponseSchema.parse(data);
}
