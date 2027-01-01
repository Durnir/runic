"use client";

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@durnir/rushui";
import { useRef } from "react";

const terms = [
  [
    "Booking a table",
    "Book up to four weeks ahead, for two people or more. You can also walk in whenever a table is free.",
  ],
  [
    "Deposits",
    "Groups of six or more pay £5 a person when they book. It comes off the bill on the day.",
  ],
  [
    "Changing a booking",
    "Change the time or the number of people until noon the day before. After that, ring the café.",
  ],
  [
    "Cancelling",
    "Cancel by noon the day before and the deposit goes back to your card. After that, we keep it.",
  ],
  [
    "Arriving late",
    "We hold your table for 15 minutes. Ring us if you need longer and we will keep it if we can.",
  ],
  [
    "How long you can stay",
    "On Saturday a table is yours for 90 minutes. On weekdays you can stay as long as you like.",
  ],
  [
    "Children",
    "We have four high chairs, so ask for one when you book. Prams fit best at the window tables.",
  ],
  [
    "Dogs",
    "Dogs on a lead are welcome at the tables by the door and in the garden. Ask for a water bowl.",
  ],
  [
    "Allergies",
    "Tell us when you book and again when you order. The kitchen handles nuts, milk and wheat every day.",
  ],
  [
    "Your own food",
    "Bring a birthday cake and we will lend you plates and a knife. Please buy other food and drinks here.",
  ],
];

export default function Example() {
  const popup = useRef<HTMLDivElement>(null);
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Read booking terms</DialogTrigger>
      {/* Start on the dialog itself, so the reader begins at the top instead of at the button. */}
      <DialogContent ref={popup} initialFocus={popup}>
        <DialogHeader>
          <DialogTitle>Booking terms</DialogTitle>
          <DialogDescription>For every table at Halfmoon Café.</DialogDescription>
        </DialogHeader>
        {terms.map(([title, text]) => (
          <section key={title} className="grid gap-1">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-rush-secondary">{text}</p>
          </section>
        ))}
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
