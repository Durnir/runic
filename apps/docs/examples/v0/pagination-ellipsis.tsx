"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@durnir/rushui";
import { Fragment, type MouseEvent, useState } from "react";

const total = 12;

/** The first and last pages, and the current page with its neighbours. */
function visible(current: number) {
  return [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
}

export default function Example() {
  const [page, setPage] = useState(5);
  // In an app, let your router follow the link. Here the page lives in state.
  const go = (next: number) => (event: MouseEvent) => {
    event.preventDefault();
    setPage(next);
  };
  const pages = visible(page);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <p aria-live="polite" className="text-sm">
        Sailings from Strömkajen, page {page} of {total}
      </p>
      <Pagination aria-label="Sailing results">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={page > 1 ? `?page=${page - 1}` : undefined}
              aria-disabled={page === 1}
              onClick={go(Math.max(1, page - 1))}
            />
          </PaginationItem>
          {pages.map((number, index) => (
            <Fragment key={number}>
              {index > 0 && number - pages[index - 1] > 1 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              <PaginationItem>
                <PaginationLink
                  href={`?page=${number}`}
                  aria-label={`Page ${number}`}
                  isActive={number === page}
                  onClick={go(number)}
                >
                  {number}
                </PaginationLink>
              </PaginationItem>
            </Fragment>
          ))}
          <PaginationItem>
            <PaginationNext
              href={page < total ? `?page=${page + 1}` : undefined}
              aria-disabled={page === total}
              onClick={go(Math.min(total, page + 1))}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
