"use client";

import { Booking } from "@/interfaces";
import ReservationCard from "./ReservationCard";
import { useOptimistic } from "react";
import { deleteReservation } from "@/lib/actions";

interface ReservationListProps {
  bookings: Booking[];
}

function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    function (currentBookings: Booking[], bookingId: string) {
      return currentBookings.filter((booking) => booking.id !== bookingId);
    },
  );

  const handleDelete = async function (
    bookingId: string,
  ): Promise<{ success: boolean; message: string }> {
    optimisticDelete(bookingId);
    return await deleteReservation(bookingId);
  };

  return (
    <ul className="space-y-6">
      {optimisticBookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}

export default ReservationList;
