export interface User {
  id: string;
  name: string;
}

export interface Cabin {
  id: string;
  // created_at: Date;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  image: string;
  description?: string;
}

export interface Booking {
  id: string;
  created_at?: Date;
  startDate: Date;
  endDate: Date;
  numNights: number;
  numGuests: number;
  cabinPrice?: number;
  extrasPrice?: number;
  totalPrice: number;
  status?: string;
  hasBreakfast?: boolean;
  isPaid?: boolean;
  observations?: string;
  guestId: string;
  cabinId: string;
  cabins: { name: string; image: string };
}

// export interface Booking extends Omit<Booking_Initial, "cabins"> {
//   cabins: { name: string; image: string };
// }

export interface Country {
  name: string;
  flag: string;
}

export interface Guest {
  id: string;
  // created_at: Date;
  fullName: string;
  email: string;
  nationalId: string;
  nationality: string;
  countryFlag: string;
}

export interface Settings {
  id: string;
  minBookingLength: number;
  maxBookingLength: number;
  maxGuestsPerBooking: number;
  breakfastPrice: number;
}

export interface Range {
  from: Date | undefined;
  to: Date | undefined;
}

export interface ReservationData {
  startDate: Date | undefined;
  endDate: Date | undefined;
  numNights: number;
  cabinPrice: number;
  cabinId: string;
}

export interface CabinIdParams {
  params: Promise<{ cabinId: string }>;
}

export interface BookingIdParams {
  params: Promise<{
    bookingId: string;
  }>;
}
