import { z } from "zod";

export const RoomCategorySchema = z.enum(["featured", "standard"]);

export const RoomSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: RoomCategorySchema,
  pricePerNight: z.number().positive(),
  sqft: z.number().positive(),
  maxGuests: z.number().positive(),
  bedType: z.string(),
  description: z.string(),
  imageUrl: z.string().url(),
  imageAlt: z.string(),
  badge: z.string().nullish(),
  accessibility: z.boolean().default(false),
});

export const RoomsResponseSchema = z.array(RoomSchema);

export type Room = z.infer<typeof RoomSchema>;
export type RoomCategory = z.infer<typeof RoomCategorySchema>;
