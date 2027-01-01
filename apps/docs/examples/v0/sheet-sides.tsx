"use client";

import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@durnir/rushui";

const sides = ["top", "right", "bottom", "left"] as const;
const items = [
  ["Two flat whites", "Ready"],
  ["Almond croissant", "Warming up"],
];

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="secondary" />}>From {side}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Order for table 4</SheetTitle>
              <SheetDescription>This sheet opens from the {side} edge.</SheetDescription>
            </SheetHeader>
            <dl className="grid gap-(--rush-gap) px-4 pb-4">
              {items.map(([item, status]) => (
                <div
                  key={item}
                  className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3"
                >
                  <dt className="font-semibold">{item}</dt>
                  <dd className="text-rush-secondary">{status}</dd>
                </div>
              ))}
            </dl>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
