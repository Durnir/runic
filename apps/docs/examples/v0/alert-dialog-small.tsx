"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@durnir/rushui";
import { IconClock } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [sailing, setSailing] = useState("09:15");
  // Set the offer as the dialog opens, so its text stays put while it closes.
  const [offer, setOffer] = useState("10:15");
  return (
    <div className="grid justify-items-center gap-3">
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="secondary" />}
          onClick={() => setOffer(sailing === "09:15" ? "10:15" : "09:15")}
        >
          Change sailing
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <IconClock aria-hidden="true" />
            </AlertDialogMedia>
            <AlertDialogTitle>Move to the {offer} sailing?</AlertDialogTitle>
            <AlertDialogDescription>
              Your seats move to the other ferry. The fare stays the same.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Not now</AlertDialogCancel>
            <AlertDialogAction onClick={() => setSailing(offer)}>Move</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p role="status" className="text-sm text-rush-secondary">
        Booked on the {sailing} ferry to Sandhamn.
      </p>
    </div>
  );
}
