"use client";

import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";
import { Fragment } from "react";

const harbours = [
  {
    value: "Stockholm archipelago",
    items: [
      { value: "vaxholm", label: "Vaxholm" },
      { value: "sandhamn", label: "Sandhamn" },
      { value: "uto", label: "Utö" },
    ],
  },
  {
    value: "Across the Baltic",
    items: [
      { value: "mariehamn", label: "Mariehamn" },
      { value: "turku", label: "Turku" },
      { value: "helsinki", label: "Helsinki" },
    ],
  },
];

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="arrival-harbour">Arrival harbour</Label>
      <Select items={harbours} defaultValue="sandhamn" name="harbour">
        <SelectTrigger id="arrival-harbour" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {harbours.map((group, index) => (
            <Fragment key={group.value}>
              {index > 0 && <SelectSeparator />}
              <SelectGroup>
                <SelectLabel>{group.value}</SelectLabel>
                {group.items.map((harbour) => (
                  <SelectItem key={harbour.value} value={harbour.value}>
                    {harbour.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </Fragment>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
