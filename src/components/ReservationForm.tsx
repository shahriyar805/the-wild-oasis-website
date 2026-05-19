"use client";

import { useReservation } from "@/contexts/useReservation";
import { Cabin, ReservationData } from "@/interfaces";
// import { createReservation } from "@/lib/actions";
import type { User } from "@auth/core/types";
import { differenceInDays } from "date-fns";
import SubmitButton from "./SubmitButton";

interface ReservationFormProps {
  cabin: Cabin;
  user: User;
  onReservation: (reservationData: ReservationData, formData: FormData) => void;
}

function ReservationForm({ cabin, user, onReservation }: ReservationFormProps) {
  const { range, resetRange } = useReservation();
  const { id: cabinId, maxCapacity, regularPrice, discount } = cabin;

  const { from: startDate, to: endDate } = range;

  const numNights = differenceInDays(endDate ?? "", startDate ?? "");
  const cabinPrice = numNights * (regularPrice - discount);

  const reservationData: ReservationData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId,
  };

  const createReservationWithData = onReservation.bind(null, reservationData);

  return (
    <div className="scale-[1.01]">
      <div className="bg-primary-800 text-primary-300 flex items-center justify-between px-16 py-2">
        <p>Logged in as</p>
        {user && (
          <div className="flex items-center gap-4">
            <picture>
              <img
                // Important to display google profile images
                referrerPolicy="no-referrer"
                className="h-8 rounded-full"
                src={user.image as string | undefined}
                alt={user.name as string | undefined}
              />
            </picture>
            <p>{user.name}</p>
          </div>
        )}
      </div>

      <form
        // action={createReservationWithData}
        action={async (formData: FormData) => {
          await createReservationWithData(formData);
          resetRange();
        }}
        className="bg-primary-900 flex flex-col gap-5 px-16 py-10 text-lg"
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="bg-primary-200 text-primary-800 w-full rounded-sm px-5 py-3 shadow-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="bg-primary-200 text-primary-800 w-full rounded-sm px-5 py-3 shadow-sm"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        <div className="flex items-center justify-end gap-6">
          {!(startDate && endDate) ? (
            <p className="text-primary-300 text-base">
              Start by selecting dates
            </p>
          ) : (
            <SubmitButton pendingLabel="Reserving...">Reserve now</SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

export default ReservationForm;
