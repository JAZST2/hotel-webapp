import type { Metadata } from "next";
import Link from "next/link";
import { getDiningVenues } from "@/features/dining";
import { DiningSection } from "@/features/dining";
import { getWellnessData } from "@/features/wellness";
import { WellnessSection } from "@/features/wellness";

export const metadata: Metadata = {
  title: "Dining & Wellness",
  description:
    "A curated journey of culinary excellence and holistic rejuvenation at The Aura — featuring restaurant Lumina, The Obsidian Room, and The Aura Spa.",
};

export default async function DiningWellnessPage() {
  const [venues, wellnessData] = await Promise.all([
    getDiningVenues(),
    getWellnessData(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-20 px-6 lg:px-12 max-w-[1440px] mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl text-charcoal mb-6 leading-tight">
            Nourish &amp; Restore
          </h1>
          <p className="text-neutral-500 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto">
            A curated journey of culinary excellence and holistic rejuvenation,
            designed to elevate your senses.
          </p>

          {/* In-page anchor tabs */}
          <div className="flex items-center justify-center space-x-8 border-b border-neutral-200 pb-4 max-w-md mx-auto">
            <Link
              href="#dining-section"
              className="text-sm font-medium text-charcoal border-b border-charcoal pb-4 -mb-[17px] transition-colors"
            >
              Dining Experiences
            </Link>
            <Link
              href="#wellness-section"
              className="text-sm text-neutral-500 hover:text-charcoal pb-4 -mb-[17px] transition-colors"
            >
              Spa &amp; Wellness
            </Link>
          </div>
        </div>
      </section>

      <DiningSection venues={venues} />
      <WellnessSection data={wellnessData} />
    </>
  );
}
