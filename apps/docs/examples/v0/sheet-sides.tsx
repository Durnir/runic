"use client";

import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@durnir/runic";

const sides = ["top", "right", "bottom", "left"] as const;

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>From {side}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Bergen to Oslo</SheetTitle>
              <SheetDescription>This sheet opens from the {side} edge.</SheetDescription>
            </SheetHeader>
            <dl className="grid gap-2 px-4 pb-4">
              <div className="flex justify-between gap-4">
                <dt>Leaves Bergen</dt>
                <dd className="font-runic-mono text-xs">07:15</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-dashed border-runic-border pt-2">
                <dt>Arrives Oslo Central</dt>
                <dd className="font-runic-mono text-xs">14:05</dd>
              </div>
            </dl>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
