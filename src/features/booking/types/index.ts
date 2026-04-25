export interface BookingSearch {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  promoCode?: string;
}

export interface AvailabilityResponse {
  available: boolean;
  currency: string;
  rooms: Array<{
    id: string;
    name: string;
    pricePerNight: number;
    available: boolean;
  }>;
}

export type GuestOption = {
  label: string;
  adults: number;
  children: number;
};

export const GUEST_OPTIONS: GuestOption[] = [
  { label: "1 Adult, 0 Children", adults: 1, children: 0 },
  { label: "2 Adults, 0 Children", adults: 2, children: 0 },
  { label: "2 Adults, 1 Child", adults: 2, children: 1 },
  { label: "2 Adults, 2 Children", adults: 2, children: 2 },
  { label: "3 Adults, 0 Children", adults: 3, children: 0 },
];
