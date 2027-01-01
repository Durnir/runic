"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@durnir/rushui";
import { useState } from "react";

const destinations = [
  ["Email", "Tickets sent by email."],
  ["Text message", "Tickets sent by text message."],
  ["Phone wallet", "Tickets added to your phone wallet."],
];

export default function Example() {
  const [last, setLast] = useState("");
  return (
    <div className="grid justify-items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" />}>Tickets</DropdownMenuTrigger>
        <DropdownMenuContent className="w-48">
          <DropdownMenuItem onClick={() => setLast("Tickets downloaded as a PDF.")}>
            Download PDF
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Send to</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {destinations.map(([destination, message]) => (
                <DropdownMenuItem key={destination} onClick={() => setLast(message)}>
                  {destination}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setLast("Tickets sent to your printer.")}>
            Print
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm text-rush-secondary">
        {last}
      </p>
    </div>
  );
}
