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
  Field,
  Input,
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
        <DialogTrigger render={<Button variant="secondary" />}>Add team member</DialogTrigger>
        <DialogContent>
          <form onSubmit={save} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Add a team member</DialogTitle>
              <DialogDescription>
                They can see the schedule as soon as you add them.
              </DialogDescription>
            </DialogHeader>
            <Field label="Full name">
              <Input name="name" autoComplete="off" required />
            </Field>
            <Field label="Email for shift changes (optional)">
              <Input name="email" type="email" autoComplete="off" />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
              <Button type="submit">Add to team</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-rush-secondary">
        {added && `${added} is on the team.`}
      </p>
    </div>
  );
}
