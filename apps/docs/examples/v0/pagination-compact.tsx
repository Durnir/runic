"use client";

import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@durnir/rushui";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { type MouseEvent, useState } from "react";

const cabins = [
  "Inside cabin, two berths",
  "Sea view cabin, two berths",
  "Family cabin, four berths",
  "Suite with a sofa bed",
];

export default function Example() {
  const [index, setIndex] = useState(0);
  const go = (next: number) => (event: MouseEvent) => {
    event.preventDefault();
    setIndex(next);
  };
  const first = index === 0;
  const last = index === cabins.length - 1;
  return (
    <div className="grid w-full max-w-xs gap-3">
      <p aria-live="polite" className="text-sm font-medium">
        {cabins[index]}
      </p>
      <Pagination aria-label="Cabins on the night ferry" className="justify-start">
        <PaginationContent>
          <PaginationItem>
            <PaginationLink
              href={first ? undefined : `?cabin=${index}`}
              aria-disabled={first}
              onClick={go(Math.max(0, index - 1))}
            >
              <IconChevronLeft aria-hidden="true" className="rtl:rotate-180" />
              <span className="sr-only">Previous cabin</span>
            </PaginationLink>
          </PaginationItem>
          <PaginationItem className="px-2 font-rush-mono text-xs tabular-nums">
            {index + 1} of {cabins.length}
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              href={last ? undefined : `?cabin=${index + 2}`}
              aria-disabled={last}
              onClick={go(Math.min(cabins.length - 1, index + 1))}
            >
              <IconChevronRight aria-hidden="true" className="rtl:rotate-180" />
              <span className="sr-only">Next cabin</span>
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
