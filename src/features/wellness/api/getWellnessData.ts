import { WellnessResponseSchema } from "@/lib/schemas/wellness.schema";
import type { WellnessData } from "@/lib/schemas/wellness.schema";
import { apiClient } from "@/lib/api-client";

const USE_MOCKS =
  process.env.NEXT_PUBLIC_USE_MOCKS === "true" ||
  !process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getWellnessData(): Promise<WellnessData> {
  if (USE_MOCKS) {
    const data = await import("@/mocks/wellness.json");
    return WellnessResponseSchema.parse(data.default);
  }

  const data = await apiClient.get<unknown>("/wellness");
  return WellnessResponseSchema.parse(data);
}
