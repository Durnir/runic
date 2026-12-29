"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSegmentItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@durnir/runic";
import { useState } from "react";

const tray = "mx-1 mb-1 flex gap-0.5 rounded-runic-button bg-runic-muted p-0.5";

export default function Example() {
  const [clock, setClock] = useState("24");
  const [rows, setRows] = useState("comfortable");
  return (
    <div className="grid justify-items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Timetable view
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-60">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Clock</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={clock} onValueChange={setClock} className={tray}>
              <DropdownMenuSegmentItem value="24">24-hour</DropdownMenuSegmentItem>
              <DropdownMenuSegmentItem value="12">12-hour</DropdownMenuSegmentItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Rows</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={rows} onValueChange={setRows} className={tray}>
              <DropdownMenuSegmentItem value="compact">Compact</DropdownMenuSegmentItem>
              <DropdownMenuSegmentItem value="comfortable">Comfortable</DropdownMenuSegmentItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm text-runic-secondary">
        Arrives in Oslo at {clock === "24" ? "14:05" : "2:05 pm"}, in {rows} rows.
      </p>
    </div>
  );
}
