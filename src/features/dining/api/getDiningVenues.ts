import { DiningVenuesResponseSchema } from "@/lib/schemas/dining.schema";
import type { DiningVenue } from "@/lib/schemas/dining.schema";
import { apiClient } from "@/lib/api-client";

const USE_MOCKS =
  process.env.NEXT_PUBLIC_USE_MOCKS === "true" ||
  !process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getDiningVenues(): Promise<DiningVenue[]> {
  if (USE_MOCKS) {
    const data = await import("@/mocks/dining-venues.json");
    return DiningVenuesResponseSchema.parse(data.default);
  }

  const data = await apiClient.get<unknown>("/dining/venues");
  return DiningVenuesResponseSchema.parse(data);
}
