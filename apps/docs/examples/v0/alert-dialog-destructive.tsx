"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@durnir/rushui";
import { useRef, useState } from "react";

export default function Example() {
  const [cancelled, setCancelled] = useState(false);
  // The trigger leaves once the booking is cancelled, so focus moves to the summary.
  const summary = useRef<HTMLParagraphElement>(null);
  return (
    <div className="grid w-full max-w-xs justify-items-start gap-3">
      <p ref={summary} tabIndex={-1} className="text-sm outline-none">
        {cancelled
          ? "Booking cancelled. The fare goes back to your card."
          : "Utö, Saturday 09:15. Two seats."}
      </p>
      <AlertDialog>
        {cancelled ? (
          <Button
            variant="secondary"
            onClick={() => {
              setCancelled(false);
              summary.current?.focus();
            }}
          >
            Book again
          </Button>
        ) : (
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            Cancel booking
          </AlertDialogTrigger>
        )}
        <AlertDialogContent finalFocus={summary}>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel your trip to Utö?</AlertDialogTitle>
            <AlertDialogDescription>
              Both seats on Saturday’s 09:15 ferry are released and the fare goes back to your card.
              You can’t undo this.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep booking</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => setCancelled(true)}>
              Cancel booking
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
