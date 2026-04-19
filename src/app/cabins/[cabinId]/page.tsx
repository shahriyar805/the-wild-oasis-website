import { Suspense } from "react";
import { getCabin, getCabins } from "@/lib/data-service";
import Reservation from "@/components/Reservation";
import Spinner from "@/components/Spinner";
import CabinComponent from "@/components/CabinComponent";
import { CabinIdParams } from "@/interfaces";

// // PLACEHOLDER DATA
// const cabin = {
//   id: 89,
//   name: "001",
//   maxCapacity: 2,
//   regularPrice: 250,
//   discount: 0,
//   description:
//     "Discover the ultimate luxury getaway for couples in the cozy wooden cabin 001. Nestled in a picturesque forest, this stunning cabin offers a secluded and intimate retreat. Inside, enjoy modern high-quality wood interiors, a comfortable seating area, a fireplace and a fully-equipped kitchen. The plush king-size bed, dressed in fine linens guarantees a peaceful nights sleep. Relax in the spa-like shower and unwind on the private deck with hot tub.",
//   image:
//     "https://dclaevazetcjjkrzczpc.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg",
// };

export async function generateMetadata({ params }: CabinIdParams) {
  const { name } = await getCabin((await params).cabinId);

  return { title: { absolute: `Cabin ${name}` } };
}

export async function generateStaticParams() {
  const cabins = await getCabins();
  const ids = cabins.map((cabin) => ({ cabinId: String(cabin.id) }));
  return ids;
}

export default async function Page({ params }: CabinIdParams) {
  const cabin = await getCabin((await params).cabinId);

  return (
    <div className="mx-auto mt-8 max-w-6xl">
      <CabinComponent cabin={cabin} />

      <div>
        <h2 className="text-accent-400 mb-10 text-center text-5xl font-semibold">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>

        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
