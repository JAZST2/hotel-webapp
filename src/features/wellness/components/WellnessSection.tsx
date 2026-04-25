import { SpaIntro } from "./SpaIntro";
import { TreatmentList } from "./TreatmentList";
import { FacilitiesPanel } from "./FacilitiesPanel";
import type { WellnessData } from "@/lib/schemas/wellness.schema";

interface WellnessSectionProps {
  data: WellnessData;
}

export function WellnessSection({ data }: WellnessSectionProps) {
  return (
    <div id="wellness-section" className="scroll-mt-24 pt-12">
      <SpaIntro images={data.spaImages} />

      <section className="py-16 bg-cream border-t border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <TreatmentList treatments={data.treatments} />
            <FacilitiesPanel facilities={data.facilities} />
          </div>
        </div>
      </section>
    </div>
  );
}
