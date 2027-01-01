"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [breaks, setBreaks] = useState(true);
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState("Station");
  return (
    <div className="grid justify-items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" />}>
          Schedule view
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Show</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={breaks} onCheckedChange={setBreaks}>
              Breaks
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={open} onCheckedChange={setOpen}>
              Open shifts
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Group by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={group} onValueChange={setGroup}>
              {["Station", "Person", "Day"].map((name) => (
                <DropdownMenuRadioItem key={name} value={name} closeOnClick={false}>
                  {name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status" className="text-sm text-rush-secondary">
        {Number(breaks) + Number(open)} of 2 details shown, grouped by {group.toLowerCase()}
      </span>
    </div>
  );
}
