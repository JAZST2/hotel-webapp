import { z } from "zod";

export const InquiryTopicSchema = z.enum([
  "reservation",
  "dining",
  "spa",
  "events",
  "other",
]);

export const ContactInquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  topic: InquiryTopicSchema,
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const FaqItemSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
});

export const FaqsResponseSchema = z.array(FaqItemSchema);

export const InquiryResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  referenceId: z.string().optional(),
});

export type ContactInquiry = z.infer<typeof ContactInquirySchema>;
export type InquiryTopic = z.infer<typeof InquiryTopicSchema>;
export type FaqItem = z.infer<typeof FaqItemSchema>;
export type InquiryResponse = z.infer<typeof InquiryResponseSchema>;
