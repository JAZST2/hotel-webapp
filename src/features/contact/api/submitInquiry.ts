import { InquiryResponseSchema } from "@/lib/schemas/contact.schema";
import type { ContactInquiry, InquiryResponse } from "@/lib/schemas/contact.schema";

export async function submitInquiry(
  data: ContactInquiry,
): Promise<InquiryResponse> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to submit inquiry. Please try again.");
  }

  const json = await response.json();
  return InquiryResponseSchema.parse(json);
}
