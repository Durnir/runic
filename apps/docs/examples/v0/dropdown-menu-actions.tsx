"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@durnir/rushui";
import { IconClock, IconDots, IconTrash, IconUserPlus } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [last, setLast] = useState("");
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex items-center gap-3">
        <span className="text-sm">Table for six, Saturday 10:30</span>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="secondary" size="icon" aria-label="Booking actions" />}
          >
            <IconDots aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel inset>Booking</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setLast("Change time")}>
                <IconClock aria-hidden="true" />
                Change time
                <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLast("Add a guest")}>
                <IconUserPlus aria-hidden="true" />
                Add a guest
                <DropdownMenuShortcut>⌘G</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem inset onClick={() => setLast("Show receipt")}>
                Show receipt
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => setLast("Cancel booking")}>
              <IconTrash aria-hidden="true" />
              Cancel booking
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p role="status" className="text-sm text-rush-secondary">
        {last && `Last action: ${last}`}
      </p>
    </div>
  );
}
