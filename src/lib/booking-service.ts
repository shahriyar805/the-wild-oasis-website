import { Range } from "@/interfaces";
import { isWithinInterval } from "date-fns";

export function isAlreadyBooked(range: Range, datesArr: Array<Date>) {
  return (
    range.from &&
    range.to &&
    datesArr.some((date) =>
      isWithinInterval(date, {
        start: range.from as Date,
        end: range.to as Date,
      }),
    )
  );
}
