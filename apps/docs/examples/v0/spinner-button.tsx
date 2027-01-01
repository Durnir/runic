"use client";

import { Button, Spinner } from "@durnir/rushui";
import { useEffect, useState } from "react";

export default function Example() {
  const [pending, setPending] = useState(false);
  const [booked, setBooked] = useState(false);
  useEffect(() => {
    if (!pending) return;
    // Stands in for the booking request.
    const request = setTimeout(() => {
      setPending(false);
      setBooked(true);
    }, 1500);
    return () => clearTimeout(request);
  }, [pending]);
  return (
    <div className="grid justify-items-center gap-3">
      <Button
        disabled={pending}
        focusableWhenDisabled
        onClick={() => {
          setBooked(false);
          setPending(true);
        }}
      >
        {pending && <Spinner aria-hidden="true" />}
        {pending ? "Booking…" : "Book a table"}
      </Button>
      <p role="status" className="min-h-5 text-sm text-rush-secondary">
        {booked ? "Table booked for Saturday at 10:30." : ""}
      </p>
    </div>
  );
}
