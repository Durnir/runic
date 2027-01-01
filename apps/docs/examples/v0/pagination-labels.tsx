"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@durnir/rushui";
import { type MouseEvent, useState } from "react";

const windows = ["08:00 to 10:00", "10:00 to 12:00", "12:00 to 14:00", "14:00 to 16:00"];

export default function Example() {
  const [index, setIndex] = useState(1);
  const go = (next: number) => (event: MouseEvent) => {
    event.preventDefault();
    setIndex(next);
  };
  const first = index === 0;
  const last = index === windows.length - 1;
  return (
    <div className="grid w-full justify-items-center gap-4">
      <p aria-live="polite" className="text-sm">
        Free tables, {windows[index]}
      </p>
      <Pagination aria-label="Free tables by time">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              text="Earlier tables"
              href={first ? undefined : `?window=${index - 1}`}
              aria-disabled={first}
              onClick={go(Math.max(0, index - 1))}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              text="Later tables"
              href={last ? undefined : `?window=${index + 1}`}
              aria-disabled={last}
              onClick={go(Math.min(windows.length - 1, index + 1))}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
