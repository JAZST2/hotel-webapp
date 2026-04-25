import { Button } from "@/components/ui/Button";
import type { SpaTreatment } from "@/lib/schemas/wellness.schema";

interface TreatmentListProps {
  treatments: SpaTreatment[];
}

export function TreatmentList({ treatments }: TreatmentListProps) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-charcoal mb-8 border-b border-neutral-200 pb-4">
        Signature Treatments
      </h3>

      <div className="space-y-6">
        {treatments.map((treatment, i) => (
          <div key={treatment.id}>
            <div className="flex justify-between items-start group cursor-pointer">
              <div>
                <h4 className="text-base font-medium text-charcoal group-hover:text-neutral-600 transition-colors">
                  {treatment.name}
                </h4>
                <p className="text-sm text-neutral-500 mt-1">
                  {treatment.durations}
                </p>
              </div>
              <div className="text-sm font-medium text-charcoal pl-4 whitespace-nowrap">
                {treatment.priceLabel}
              </div>
            </div>
            {i < treatments.length - 1 && (
              <div className="w-full h-px bg-neutral-200 mt-6" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Button variant="primary" size="lg">
          Book a Treatment
        </Button>
      </div>
    </div>
  );
}
