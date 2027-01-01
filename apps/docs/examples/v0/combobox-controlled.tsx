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

const staff = [
  "Aiko Mori",
  "Elif Demir",
  "Jonas Okafor",
  "Maja Lind",
  "Nora Quinn",
  "Priya Nair",
  "Ruben Castro",
  "Sam Whitlock",
  "Theo Marsh",
];

export default function Example() {
  const [person, setPerson] = useState<string | null>("Theo Marsh");
  return (
    <Field
      label="Friday evening, bar"
      description={person ? `${person} works from 13:30.` : "Choose who takes this shift."}
      className="w-full max-w-xs"
    >
      <Combobox items={staff} value={person} onValueChange={setPerson} name="person">
        <ComboboxInput triggerLabel="Show staff" placeholder="Find a person…" />
        <ComboboxContent>
          <ComboboxEmpty>Nobody on the team matches.</ComboboxEmpty>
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
