"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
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
    <Field
      label="Get off at"
      description={station ? `Bergen to ${station}` : "Choose where you get off."}
      className="w-full max-w-xs"
    >
      <Combobox items={stations} value={station} onValueChange={setStation} name="to">
        <ComboboxInput triggerLabel="Show stations" placeholder="Find a station…" />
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
    </Field>
  );
}
