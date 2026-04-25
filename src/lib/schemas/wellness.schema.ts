import { z } from "zod";

export const SpaTreatmentSchema = z.object({
  id: z.string(),
  name: z.string(),
  durations: z.string(),
  priceFrom: z.number().positive(),
  priceLabel: z.string(),
});

export const SpaFacilitySchema = z.object({
  id: z.string(),
  name: z.string(),
  hours: z.string(),
  icon: z.string(),
  notes: z.string().nullish(),
});

export const WellnessResponseSchema = z.object({
  treatments: z.array(SpaTreatmentSchema),
  facilities: z.array(SpaFacilitySchema),
  spaImages: z.array(
    z.object({ url: z.string().url(), alt: z.string() })
  ),
});

export type SpaTreatment = z.infer<typeof SpaTreatmentSchema>;
export type SpaFacility = z.infer<typeof SpaFacilitySchema>;
export type WellnessData = z.infer<typeof WellnessResponseSchema>;
