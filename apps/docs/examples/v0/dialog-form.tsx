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
  Input,
  Label,
} from "@durnir/rushui";
import { type FormEvent, useState } from "react";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState("");
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAdded(String(new FormData(event.currentTarget).get("name")));
    setOpen(false);
  }
  return (
    <div className="grid justify-items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Add passenger</DialogTrigger>
        <DialogContent>
          <form onSubmit={save} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Add a passenger</DialogTitle>
              <DialogDescription>They travel with you on the 09:15 ferry to Utö.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              <Label htmlFor="passenger-name">Full name</Label>
              <Input id="passenger-name" name="name" autoComplete="name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="passenger-email">Email for tickets (optional)</Label>
              <Input id="passenger-email" name="email" type="email" autoComplete="email" />
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button type="submit">Add to booking</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-rush-secondary">
        {added && `${added} is on the booking.`}
      </p>
    </div>
  );
}
