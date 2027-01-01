"use client";

import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@durnir/rushui";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { type MouseEvent, useState } from "react";

const cakes = [
  "Banana bread with walnuts",
  "Lemon drizzle cake",
  "Carrot cake with orange icing",
  "Sticky ginger loaf",
];

export default function Example() {
  const [index, setIndex] = useState(0);
  const go = (next: number) => (event: MouseEvent) => {
    event.preventDefault();
    setIndex(next);
  };
  const first = index === 0;
  const last = index === cakes.length - 1;
  return (
    <div className="grid w-full max-w-xs gap-3">
      <p aria-live="polite" className="text-sm font-medium">
        {cakes[index]}
      </p>
      <Pagination aria-label="Cakes this week" className="justify-start">
        <PaginationContent>
          <PaginationItem>
            <PaginationLink
              href={first ? undefined : `?cake=${index}`}
              aria-disabled={first}
              onClick={go(Math.max(0, index - 1))}
            >
              <IconChevronLeft aria-hidden="true" className="rtl:rotate-180" />
              <span className="sr-only">Previous cake</span>
            </PaginationLink>
          </PaginationItem>
          <PaginationItem className="px-2 font-rush-mono text-xs tabular-nums">
            {index + 1} of {cakes.length}
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              href={last ? undefined : `?cake=${index + 2}`}
              aria-disabled={last}
              onClick={go(Math.min(cakes.length - 1, index + 1))}
            >
              <IconChevronRight aria-hidden="true" className="rtl:rotate-180" />
              <span className="sr-only">Next cake</span>
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
