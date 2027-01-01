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
  const [time, setTime] = useState("10:30");
  // Set the offer as the dialog opens, so its text stays put while it closes.
  const [offer, setOffer] = useState("11:30");
  return (
    <div className="grid justify-items-center gap-3">
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="secondary" />}
          onClick={() => setOffer(time === "10:30" ? "11:30" : "10:30")}
        >
          Change time
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <IconClock aria-hidden="true" />
            </AlertDialogMedia>
            <AlertDialogTitle>Move your table to {offer}?</AlertDialogTitle>
            <AlertDialogDescription>
              You keep the same table by the window, for the same six people.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Not now</AlertDialogCancel>
            <AlertDialogAction onClick={() => setTime(offer)}>Move</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p role="status" className="text-sm text-rush-secondary">
        Table for six on Saturday at {time}.
      </p>
    </div>
  );
}
