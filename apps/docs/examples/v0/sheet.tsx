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
      <SheetTrigger render={<Button variant="secondary" />}>Menu filters</SheetTrigger>
      <SheetContent side="right" keepMounted>
        <SheetHeader>
          <SheetTitle>Menu filters</SheetTitle>
          <SheetDescription>Choose what to show.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4">
          <Label>
            <Checkbox defaultChecked />
            Drinks
          </Label>
          <Label>
            <Checkbox defaultChecked />
            Bakery
          </Label>
          <Label>
            <Checkbox />
            Lunch
          </Label>
        </div>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
