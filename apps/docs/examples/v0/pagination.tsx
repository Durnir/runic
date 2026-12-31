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

const href = (page: number) => `#departure-${page}`;
function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export default function Example() {
  const routes = [
    "Bergen to Oslo · 07:15",
    "Oslo to Trondheim · 09:30",
    "Trondheim to Bodø · 12:10",
  ];
  const page = useSyncExternalStore(
    subscribe,
    () => routes.findIndex((_, i) => href(i + 1) === window.location.hash) + 1 || 1,
    () => 1,
  );
  return (
    <div className="grid w-full justify-items-center gap-4">
      <span aria-live="polite" className="text-sm">
        {routes[page - 1]}
      </span>
      <Pagination aria-label="Departures">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={page > 1 ? href(page - 1) : undefined}
              aria-disabled={page === 1}
            />
          </PaginationItem>
          {routes.map((route, index) => (
            <PaginationItem key={route}>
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
              href={page < routes.length ? href(page + 1) : undefined}
              aria-disabled={page === routes.length}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
