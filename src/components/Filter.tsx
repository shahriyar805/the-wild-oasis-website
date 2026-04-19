"use client";

import { Key } from "react";
import FilterButton from "./FilterButton";

const cabinSizes = [
  { filter: "all", child: "All cabins" },
  { filter: "small", child: "1\u{02014}3 guests" },
  { filter: "medium", child: "4\u{02014}7 guests" },
  { filter: "large", child: "8 or more guests" },
];

function Filter() {
  return (
    <div className="border-primary-800 flex border">
      {cabinSizes.map((size) => (
        <FilterButton key={size.filter as Key} filter={size.filter}>
          {size.child}
        </FilterButton>
      ))}
      {/* <FilterButton filter="all">All cabins</FilterButton>
      <FilterButton filter="small">1&mdash;3 guests</FilterButton>
      <FilterButton filter="medium">4&mdash;7 guests</FilterButton>
      <FilterButton filter="large">8 or more guests</FilterButton> */}
    </div>
  );
}

export default Filter;
