"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Loader2, CheckCircle } from "lucide-react";
import { useInquiryForm } from "../hooks/useInquiryForm";

const TOPIC_OPTIONS = [
  { value: "reservation", label: "Room Reservation" },
  { value: "dining", label: "Dining & Restaurant" },
  { value: "spa", label: "Spa & Wellness" },
  { value: "events", label: "Private Events" },
  { value: "other", label: "Other" },
];

export function InquiryForm() {
  const {
    form,
    errors,
    isLoading,
    isSuccess,
    serverError,
    updateField,
    handleSubmit,
  } = useInquiryForm();

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <CheckCircle size={48} className="text-charcoal mb-6" strokeWidth={1} />
        <h3 className="font-serif text-2xl text-charcoal mb-3">
          Message Received
        </h3>
        <p className="text-neutral-500 text-sm max-w-sm">
          Thank you for reaching out. Our concierge team will respond within 2
          hours during business hours.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-10">
        <h2 className="font-serif text-3xl text-charcoal mb-3">
          Send an Inquiry
        </h2>
        <p className="text-neutral-500 text-sm">
          Our concierge team typically responds within 2 hours during business
          hours.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Input
            label="Full Name"
            placeholder="Jane Doe"
            value={form.fullName ?? ""}
            onChange={(e) => updateField("fullName", e.target.value)}
            error={errors.fullName}
            autoComplete="name"
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="jane@example.com"
            value={form.email ?? ""}
            onChange={(e) => updateField("email", e.target.value)}
            error={errors.email}
            autoComplete="email"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
            hint="optional"
            value={form.phone ?? ""}
            onChange={(e) => updateField("phone", e.target.value)}
            autoComplete="tel"
          />
          <Select
            label="Inquiry Topic"
            options={TOPIC_OPTIONS}
            value={form.topic ?? "reservation"}
            onChange={(e) =>
              updateField(
                "topic",
                e.target.value as typeof form.topic,
              )
            }
            error={errors.topic}
          />
        </div>

        <div className="relative">
          <label
            htmlFor="message"
            className="block text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="How can we assist you today?"
            value={form.message ?? ""}
            onChange={(e) => updateField("message", e.target.value)}
            className={[
              "w-full bg-transparent border-b border-neutral-300 py-3 text-charcoal text-sm placeholder-neutral-400 resize-none transition-colors",
              "focus:outline-none focus:border-charcoal focus:shadow-[0_1px_0_0_#2D2D2D]",
              errors.message ? "border-red-500" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-500">{errors.message}</p>
          )}
        </div>

        {serverError && (
          <p className="text-sm text-red-600 bg-red-50 p-3 rounded-sm">
            {serverError}
          </p>
        )}

        <div className="pt-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isLoading}
            className="w-full md:w-auto"
          >
            {isLoading && <Loader2 size={16} className="animate-spin mr-2" />}
            Send Message
          </Button>
        </div>
      </form>
    </div>
  );
}
