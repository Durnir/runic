"use client";

import { Button, Spinner } from "@durnir/rushui";
import { useEffect, useState } from "react";

const departures = [
  ["08:15", "Vaxholm"],
  ["09:40", "Sandhamn"],
  ["11:05", "Utö"],
];

export default function Example() {
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (!loading) return;
    // Stands in for the request.
    const request = setTimeout(() => {
      setLoading(false);
      setChecked(true);
    }, 1500);
    return () => clearTimeout(request);
  }, [loading]);
  return (
    <div className="grid w-full max-w-xs gap-2 text-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-medium">From Strömkajen</h3>
        <Button
          size="sm"
          variant="secondary"
          disabled={loading}
          focusableWhenDisabled
          onClick={() => setLoading(true)}
        >
          Refresh
        </Button>
      </div>
      <ul aria-busy={loading}>
        {departures.map(([time, island]) => (
          <li
            key={time}
            className="flex justify-between border-b border-dashed border-rush-border py-2"
          >
            {island}
            <span className="font-rush-mono text-xs tabular-nums">{time}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="flex min-h-5 items-center gap-2 text-rush-secondary">
        {loading && <Spinner aria-hidden="true" />}
        {loading ? "Checking for changes…" : checked ? "No changes since your last check." : ""}
      </p>
    </div>
  );
}
