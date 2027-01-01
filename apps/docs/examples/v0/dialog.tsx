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

const items = [
  ["2 flat whites", "£6.80"],
  ["1 almond croissant", "£3.60"],
  ["Total", "£10.40"],
];

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>View order</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Order for table 4</DialogTitle>
          <DialogDescription>Taken by Maja at 09:12</DialogDescription>
        </DialogHeader>
        <dl className="grid gap-(--rush-gap)">
          {items.map(([item, price]) => (
            <div
              key={item}
              className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3 last:font-semibold"
            >
              <dt>{item}</dt>
              <dd className="tabular-nums">{price}</dd>
            </div>
          ))}
        </dl>
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
