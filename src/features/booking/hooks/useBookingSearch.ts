"use client";

import { useState } from "react";
import type { BookingSearch } from "../types";

const DEFAULT_STATE: BookingSearch = {
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  promoCode: "",
};

export function useBookingSearch() {
  const [search, setSearch] = useState<BookingSearch>(DEFAULT_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = <K extends keyof BookingSearch>(
    key: K,
    value: BookingSearch[K],
  ) => {
    setSearch((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (!search.checkIn || !search.checkOut) {
      setError("Please select check-in and check-out dates.");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      // Will call checkAvailability(search) when backend is ready
      await new Promise((r) => setTimeout(r, 800));
    } catch {
      setError("Unable to check availability. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return { search, updateField, handleSubmit, isLoading, error };
}
