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
    "Changing a ticket",
    "Change a flexible ticket for free until the ferry leaves. A standard ticket can be changed once, for a fee, up to a day before departure.",
  ],
  [
    "Refunds",
    "Flexible tickets are refunded in full until departure. Standard tickets are refunded only when we cancel the sailing.",
  ],
  [
    "Children",
    "Children under seven travel free with an adult and don’t need a seat of their own. Older children need a child ticket.",
  ],
  [
    "Bicycles and prams",
    "Bicycles need their own ticket and travel on the rack at the bow. Prams and wheelchairs travel free and board first.",
  ],
  [
    "Pets",
    "Dogs on a lead and pets in a carrier are welcome on the outer deck and in the marked area of the saloon.",
  ],
  [
    "Luggage",
    "Bring as much as you can carry in one trip. Leave large bags on the shelves by the door, not in the aisle.",
  ],
  [
    "Boarding",
    "Boarding closes two minutes before departure. Show your ticket on your phone or on paper to the crew at the gangway.",
  ],
  [
    "Delays and cancellations",
    "When ice or storms stop a sailing, we move you to the next one that runs or refund your ticket, as you choose.",
  ],
  [
    "Lost property",
    "Things left on board are kept at the harbour office for a month. Describe what you lost and which sailing you took.",
  ],
  [
    "On board",
    "Smoking is not allowed anywhere on board. Keep children with you on deck and stay behind the railings.",
  ],
];

export default function Example() {
  const popup = useRef<HTMLDivElement>(null);
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Read ticket terms</DialogTrigger>
      {/* Start on the dialog itself, so the reader begins at the top instead of at the button. */}
      <DialogContent ref={popup} initialFocus={popup}>
        <DialogHeader>
          <DialogTitle>Ticket terms</DialogTitle>
          <DialogDescription>For every archipelago ferry from Strömkajen.</DialogDescription>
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
