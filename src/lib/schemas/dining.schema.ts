import { z } from "zod";

export const DiningVenueTypeSchema = z.enum(["restaurant", "bar", "room-service"]);

export const DiningVenueSchema = z.object({
  id: z.string(),
  name: z.string(),
  subtitle: z.string(),
  type: DiningVenueTypeSchema,
  description: z.string(),
  hours: z.string().nullish(),
  dressCode: z.string().nullish(),
  imageUrl: z.string().url(),
  imageAlt: z.string(),
  ctaLabel: z.string(),
});

export const DiningVenuesResponseSchema = z.array(DiningVenueSchema);

export type DiningVenue = z.infer<typeof DiningVenueSchema>;
export type DiningVenueType = z.infer<typeof DiningVenueTypeSchema>;
