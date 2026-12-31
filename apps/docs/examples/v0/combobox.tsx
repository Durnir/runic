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

export default function Example() {
  const cities = ["Bergen", "Helsinki", "Oslo", "Reykjavík", "Stockholm", "Tromsø"];
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="destination">Destination</Label>
      <Combobox items={cities} name="destination">
        <ComboboxInput id="destination" placeholder="Find a city…" />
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
    </div>
  );
}
