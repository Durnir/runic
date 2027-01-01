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

const menu: Group[] = [
  { value: "Coffee", items: ["Americano", "Cortado", "Flat white", "Oat latte"] },
  { value: "Tea", items: ["Earl Grey", "Fresh mint"] },
  { value: "Bakery", items: ["Almond croissant", "Banana bread", "Cheese scone"] },
];

export default function Example() {
  return (
    <Field label="Add to order" className="w-full max-w-xs">
      <Combobox items={menu} name="item">
        <ComboboxInput triggerLabel="Show menu" placeholder="Find an item…" />
        <ComboboxContent>
          <ComboboxEmpty>Nothing on the menu matches.</ComboboxEmpty>
          <ComboboxList>
            {(group: Group) => (
              <ComboboxGroup key={group.value}>
                <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                {group.items.map((item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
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
