"use client";

import { Spinner } from "@durnir/runic";

export default function Example() {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-sm">
      <Spinner aria-hidden="true" className="text-runic-signal" />
      Finding departures…
    </span>
  );
}
