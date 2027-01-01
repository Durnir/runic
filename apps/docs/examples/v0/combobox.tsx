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
  const cities = ["Bergen", "Helsinki", "Oslo", "Reykjavík", "Stockholm", "Tromsø"];
  return (
    <Field label="Destination" className="w-full max-w-xs">
      <Combobox items={cities} name="destination">
        <ComboboxInput placeholder="Find a city…" />
        <ComboboxContent>
          <ComboboxEmpty>No matching cities</ComboboxEmpty>
          <ComboboxList>
            {(city: string) => (
              <ComboboxItem key={city} value={city}>
                {city}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
