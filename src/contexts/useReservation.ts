import { useContext } from "react";
import { ReservationContext } from "./ReservationContext";

function useReservation() {
  const contextValue = useContext(ReservationContext);

  if (contextValue === undefined)
    throw new Error(
      "ReservationContext was used outside the ReservationProvider.",
    );

  return contextValue;
}

export { useReservation };
