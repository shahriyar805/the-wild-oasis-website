import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface FilterButtonProps {
  children: string;
  filter: string;
}

function FilterButton({ children, filter }: FilterButtonProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const activeFilter = searchParams.get("capacity") ?? "all";

  const handleFilter = function (filter: string) {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", filter);
    router.replace(`${pathName}?${params.toString()}`, { scroll: false });
  };

  return (
    <button
      className={`hover:bg-primary-700 cursor-pointer px-5 py-2 ${filter === activeFilter && "bg-primary-700 text-primary-50"}`}
      onClick={() => handleFilter(filter)}
    >
      {children}
    </button>
  );
}

export default FilterButton;
