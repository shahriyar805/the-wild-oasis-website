import { CabinIdParams } from "@/interfaces";
import { getBookedDatesByCabinId, getCabin } from "@/lib/data-service";

async function GET(_: Request, { params }: CabinIdParams) {
  const { cabinId } = await params;

  try {
    const [cabin, bookedDates] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);

    return Response.json({
      cabin,
      bookedDates,
    });
  } catch {
    return Response.json({ message: "Cabin not found." });
  }
}

// async function POST() {}

export {
  GET,
  // POST,
};
