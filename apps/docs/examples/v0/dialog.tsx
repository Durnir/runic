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
  Separator,
} from "@durnir/rushui";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>View itinerary</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Bergen to Oslo</DialogTitle>
          <DialogDescription>Direct train on the Bergen Line</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="flex justify-between">
            Bergen station <strong>07:15</strong>
          </div>
          <Separator />
          <div className="flex justify-between">
            Oslo Central <strong>14:05</strong>
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
