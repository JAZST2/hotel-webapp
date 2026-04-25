import { Sparkles, Dumbbell, Waves } from "lucide-react";
import type { SpaFacility } from "@/lib/schemas/wellness.schema";

const ICON_MAP: Record<string, React.ElementType> = {
  Sparkles,
  Dumbbell,
  Waves,
};

interface FacilitiesPanelProps {
  facilities: SpaFacility[];
}

export function FacilitiesPanel({ facilities }: FacilitiesPanelProps) {
  return (
    <div className="bg-white p-10 rounded-sm shadow-soft border border-neutral-100">
      <h3 className="font-serif text-2xl text-charcoal mb-8">
        Facilities &amp; Hours
      </h3>

      <div className="space-y-6">
        {facilities.map((facility) => {
          const Icon = ICON_MAP[facility.icon] ?? Sparkles;
          return (
            <div key={facility.id}>
              <h4 className="text-sm font-medium text-charcoal mb-2 flex items-center gap-2">
                <Icon size={14} className="text-neutral-400" />
                {facility.name}
              </h4>
              <p className="text-sm text-neutral-600">{facility.hours}</p>
              {facility.notes && (
                <p className="text-xs text-neutral-500 mt-1">{facility.notes}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-neutral-100">
        <p className="text-xs text-neutral-500 italic">
          Advanced booking is highly recommended for all spa treatments. Guests
          must be 18 years or older to use the spa facilities.
        </p>
      </div>
    </div>
  );
}
