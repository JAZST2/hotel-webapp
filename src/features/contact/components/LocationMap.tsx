import Image from "next/image";
import { Navigation, Car, Building2 } from "lucide-react";

export function LocationMap() {
  return (
    <section className="relative bg-neutral-100 py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="relative h-[500px] rounded-sm overflow-hidden shadow-soft group">
          <Image
            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/e154df231e-f1c11398c154c961b55e.png"
            alt="Map view of The Aura Hotel location in New York City"
            fill
            className="object-cover grayscale opacity-80 mix-blend-multiply group-hover:opacity-100 transition-opacity duration-700"
            sizes="100vw"
          />

          {/* Map pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
            <div className="w-12 h-12 bg-charcoal text-white rounded-full flex items-center justify-center shadow-float mb-2 relative">
              <Building2 size={20} />
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-charcoal" />
            </div>
          </div>

          {/* Info card */}
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 bg-white/85 backdrop-blur-md border border-white/30 p-6 md:p-8 rounded-sm shadow-float max-w-sm w-[calc(100%-3rem)] md:w-auto">
            <h3 className="font-serif text-xl text-charcoal mb-2">The Aura</h3>
            <p className="text-sm text-neutral-600 mb-6 leading-relaxed">
              123 Luxury Avenue
              <br />
              New York, NY 10001
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-charcoal text-white py-2.5 px-6 text-xs font-medium hover:bg-neutral-800 transition-colors rounded-[2px] text-center flex items-center justify-center gap-2"
              >
                <Navigation size={12} /> Directions
              </a>
              <a
                href="#"
                className="border border-neutral-300 bg-white/50 text-charcoal py-2.5 px-6 text-xs font-medium hover:bg-white transition-colors rounded-[2px] text-center flex items-center justify-center gap-2"
              >
                <Car size={12} /> Ride Share
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
