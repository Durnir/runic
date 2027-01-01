"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
} from "@durnir/rushui";

type Group = { value: string; items: string[] };

const harbours: Group[] = [
  { value: "Stockholm archipelago", items: ["Grinda", "Möja", "Sandhamn", "Utö", "Vaxholm"] },
  { value: "Åland", items: ["Kökar", "Mariehamn"] },
  { value: "Finland", items: ["Helsinki", "Turku"] },
];

export default function Example() {
  return (
    <Field label="Harbour" className="w-full max-w-xs">
      <Combobox items={harbours} name="harbour">
        <ComboboxInput triggerLabel="Show harbours" placeholder="Find a harbour…" />
        <ComboboxContent>
          <ComboboxEmpty>No harbours match your search.</ComboboxEmpty>
          <ComboboxList>
            {(group: Group) => (
              <ComboboxGroup key={group.value}>
                <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                {group.items.map((harbour) => (
                  <ComboboxItem key={harbour} value={harbour}>
                    {harbour}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
