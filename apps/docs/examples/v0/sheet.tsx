"use client";

import {
  Button,
  Checkbox,
  Label,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@durnir/rushui";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>Route filters</SheetTrigger>
      <SheetContent side="right" keepMounted>
        <SheetHeader>
          <SheetTitle>Route filters</SheetTitle>
          <SheetDescription>Choose which services to include.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4">
          <Label>
            <Checkbox defaultChecked />
            Trains
          </Label>
          <Label>
            <Checkbox defaultChecked />
            Ferries
          </Label>
          <Label>
            <Checkbox />
            Night buses
          </Label>
        </div>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
