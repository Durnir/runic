"use client";

import { Spinner } from "@durnir/rushui";

export default function Example() {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-sm">
      <Spinner aria-hidden="true" className="text-rush-signal" />
      Finding departures…
    </span>
  );
}
