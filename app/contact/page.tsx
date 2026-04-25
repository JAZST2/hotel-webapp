import type { Metadata } from "next";
import { InquiryForm, ConciergePanel, LocationMap, getFaqs } from "@/features/contact";
import { Accordion } from "@/components/ui/Accordion";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with The Aura concierge team for reservations, special requests, and anything you need to curate the perfect stay.",
};

export default async function ContactPage() {
  const faqs = await getFaqs();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-6 lg:px-12 max-w-[1440px] mx-auto text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl text-charcoal mb-6 leading-tight">
            Get in Touch
          </h1>
          <p className="text-neutral-500 text-lg md:text-xl font-light mb-8">
            We are here to assist with reservations, special requests, and
            curating your perfect stay.
          </p>
        </div>
      </section>

      {/* Form + Concierge split */}
      <section className="py-12 bg-white border-t border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center">
              <ConciergePanel />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <LocationMap />

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-[800px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl text-charcoal mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-500 text-sm">
              Quick answers to common inquiries before you arrive.
            </p>
          </div>

          <Accordion items={faqs} />

          <div className="mt-10 text-center">
            <p className="text-xs text-neutral-500">
              Need more information?{" "}
              <Link
                href="#"
                className="text-charcoal border-b border-charcoal pb-0.5 ml-1 hover:text-neutral-600 transition-colors"
              >
                View all FAQs
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
