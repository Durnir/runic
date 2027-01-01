"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@durnir/rushui";
import { useSyncExternalStore } from "react";

const href = (page: number) => `#day-${page}`;
function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export default function Example() {
  const days = [
    "Monday: Maja opens, Jonas closes",
    "Tuesday: Jonas opens, Elif closes",
    "Wednesday: Maja opens, Theo closes",
  ];
  const page = useSyncExternalStore(
    subscribe,
    () => days.findIndex((_, i) => href(i + 1) === window.location.hash) + 1 || 1,
    () => 1,
  );
  return (
    <div className="grid w-full justify-items-center gap-4">
      <span aria-live="polite" className="text-sm">
        {days[page - 1]}
      </span>
      <Pagination aria-label="Daily shifts">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={page > 1 ? href(page - 1) : undefined}
              aria-disabled={page === 1}
            />
          </PaginationItem>
          {days.map((day, index) => (
            <PaginationItem key={day}>
              <PaginationLink
                href={href(index + 1)}
                aria-label={`Page ${index + 1}`}
                isActive={page === index + 1}
              >
                {index + 1}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href={page < days.length ? href(page + 1) : undefined}
              aria-disabled={page === days.length}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
