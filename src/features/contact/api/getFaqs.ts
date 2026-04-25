import { FaqsResponseSchema } from "@/lib/schemas/contact.schema";
import type { FaqItem } from "@/lib/schemas/contact.schema";
import { apiClient } from "@/lib/api-client";

const USE_MOCKS =
  process.env.NEXT_PUBLIC_USE_MOCKS === "true" ||
  !process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getFaqs(): Promise<FaqItem[]> {
  if (USE_MOCKS) {
    const data = await import("@/mocks/faqs.json");
    return FaqsResponseSchema.parse(data.default);
  }

  const data = await apiClient.get<unknown>("/faqs");
  return FaqsResponseSchema.parse(data);
}
