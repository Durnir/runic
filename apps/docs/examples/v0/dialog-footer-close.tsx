"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@durnir/runic";

const allowance = [
  ["Suitcases", "Two"],
  ["Hand luggage", "One bag"],
  ["Skis or a snowboard", "One pair"],
  ["Bicycle", "Book a space"],
];

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Baggage allowance</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Baggage allowance</DialogTitle>
          <DialogDescription>Bergen to Oslo, standard ticket.</DialogDescription>
        </DialogHeader>
        <dl className="grid gap-2">
          {allowance.map(([item, amount]) => (
            <div
              key={item}
              className="flex justify-between gap-4 border-t border-dashed border-runic-border pt-2"
            >
              <dt>{item}</dt>
              <dd className="text-runic-secondary">{amount}</dd>
            </div>
          ))}
        </dl>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}
