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

export default function Example() {
  const menu = [
    "Almond croissant",
    "Cheese scone",
    "Flat white",
    "Leek soup",
    "Oat latte",
    "Pot of tea",
  ];
  return (
    <Field label="Menu item" className="w-full max-w-xs">
      <Combobox items={menu} name="item">
        <ComboboxInput placeholder="Find an item…" />
        <ComboboxContent>
          <ComboboxEmpty>No matching items</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
