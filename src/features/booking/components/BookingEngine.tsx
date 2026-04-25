"use client";

import { Calendar, User, Tag, Loader2 } from "lucide-react";
import { useBookingSearch } from "../hooks/useBookingSearch";
import { GUEST_OPTIONS } from "../types";

export function BookingEngine() {
  const { search, updateField, handleSubmit, isLoading, error } =
    useBookingSearch();

  return (
    <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-float border border-white/20">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="flex flex-col md:flex-row items-center gap-4"
      >
        {/* Dates */}
        <div className="flex-1 w-full flex items-center border border-neutral-200 rounded-md px-4 py-3 bg-white hover:border-neutral-300 transition-colors">
          <Calendar size={16} className="text-neutral-400 mr-3 shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-medium">
              Check-in – Check-out
            </span>
            <input
              type="text"
              placeholder="Select Dates"
              value={
                search.checkIn && search.checkOut
                  ? `${search.checkIn} – ${search.checkOut}`
                  : ""
              }
              onChange={(e) => {
                const parts = e.target.value.split(" – ");
                updateField("checkIn", parts[0] ?? "");
                updateField("checkOut", parts[1] ?? "");
              }}
              className="text-sm font-medium text-charcoal bg-transparent border-none outline-none focus:ring-0 p-0 w-full placeholder-neutral-400"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="w-full md:w-52 flex items-center border border-neutral-200 rounded-md px-4 py-3 bg-white hover:border-neutral-300 transition-colors">
          <User size={16} className="text-neutral-400 mr-3 shrink-0" />
          <div className="flex flex-col w-full">
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-medium">
              Guests
            </span>
            <select
              value={`${search.adults}-${search.children}`}
              onChange={(e) => {
                const opt = GUEST_OPTIONS.find(
                  (o) => `${o.adults}-${o.children}` === e.target.value,
                );
                if (opt) {
                  updateField("adults", opt.adults);
                  updateField("children", opt.children);
                }
              }}
              className="text-sm font-medium text-charcoal bg-transparent border-none outline-none focus:ring-0 p-0 w-full cursor-pointer appearance-none"
            >
              {GUEST_OPTIONS.map((opt) => (
                <option
                  key={`${opt.adults}-${opt.children}`}
                  value={`${opt.adults}-${opt.children}`}
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Promo code */}
        <div className="w-full md:w-48 flex items-center border border-neutral-200 rounded-md px-4 py-3 bg-white hover:border-neutral-300 transition-colors">
          <Tag size={16} className="text-neutral-400 mr-3 shrink-0" />
          <div className="flex flex-col w-full">
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-medium">
              Promo Code
            </span>
            <input
              type="text"
              placeholder="Optional"
              value={search.promoCode ?? ""}
              onChange={(e) => updateField("promoCode", e.target.value)}
              className="text-sm font-medium text-charcoal bg-transparent border-none outline-none focus:ring-0 p-0 w-full placeholder-neutral-400"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto bg-charcoal text-white px-8 py-4 text-sm font-medium hover:bg-neutral-800 transition-colors rounded-md whitespace-nowrap disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          Check Availability
        </button>
      </form>

      {error && (
        <p className="mt-3 text-xs text-red-600 text-center">{error}</p>
      )}
    </div>
  );
}
