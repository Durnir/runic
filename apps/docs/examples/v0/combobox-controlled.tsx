"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Label,
} from "@durnir/rushui";
import { useState } from "react";

const stations = [
  "Arna",
  "Voss",
  "Myrdal",
  "Finse",
  "Geilo",
  "Gol",
  "Hønefoss",
  "Drammen",
  "Oslo S",
];

export default function Example() {
  const [station, setStation] = useState<string | null>("Myrdal");
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="get-off">Get off at</Label>
      <Combobox items={stations} value={station} onValueChange={setStation} name="to">
        <ComboboxInput id="get-off" triggerLabel="Show stations" placeholder="Find a station…" />
        <ComboboxContent>
          <ComboboxEmpty>No stations on this line match.</ComboboxEmpty>
          <ComboboxList>
            {(name: string) => (
              <ComboboxItem key={name} value={name}>
                {name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p className="text-sm text-rush-secondary">
        {station ? `Bergen to ${station}` : "Choose where you get off."}
      </p>
    </div>
  );
}
