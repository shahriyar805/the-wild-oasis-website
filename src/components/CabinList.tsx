import { Cabin } from "@/interfaces";
import CabinCard from "./CabinCard";
import { getCabins } from "@/lib/data-service";
// import { unstable_noStore as noStore } from "next/cache";

interface PageProps {
  filter: string | string[] | undefined;
}

async function CabinList({ filter }: PageProps) {
  // noStore();

  const cabins: Cabin[] = await getCabins();

  if (!cabins.length) return null;

  const filterCabins = function (
    cabins: Cabin[],
    cFilter: string | string[] | undefined,
  ) {
    switch (cFilter) {
      case "all":
        return cabins;
      case "small":
        return cabins.filter((cabin) => cabin.maxCapacity <= 3);
      case "medium":
        return cabins.filter(
          (cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7,
        );
      case "large":
        return cabins.filter((cabin) => cabin.maxCapacity >= 8);
      default:
        throw new Error(
          'Wrong value for the "filter" prop in the "CabinList" component.',
        );
    }
  };

  const displayedCabins = filterCabins(cabins, filter);

  return (
    <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:gap-12 xl:gap-14">
      {displayedCabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
