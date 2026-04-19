"use client";

import { Range } from "@/interfaces";
import { createContext, ReactNode, useState } from "react";

const ReservationContext = createContext<
  | { range: Range; setRange: (range: Range) => void; resetRange: () => void }
  | undefined
>(undefined);

const initialState = { from: undefined, to: undefined };

interface ReservationProviderProps {
  children: ReactNode;
}

function ReservationProvider({ children }: ReservationProviderProps) {
  const [range, setRange] = useState<Range>(initialState);
  const resetRange = () => setRange(initialState);

  return (
    <ReservationContext.Provider value={{ range, setRange, resetRange }}>
      {children}
    </ReservationContext.Provider>
  );
}

export default ReservationProvider;
export { ReservationContext };
