"use client";

import {
  Field,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";

const departures = [
  { value: "07:30", label: "07:30" },
  { value: "10:15", label: "10:15" },
  { value: "13:00", label: "13:00, fully booked", disabled: true },
  { value: "16:45", label: "16:45" },
];

export default function Example() {
  return (
    <Field label="Boat to Sandhamn" className="w-full max-w-xs">
      <Select items={departures} name="time">
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose a time" />
        </SelectTrigger>
        <SelectContent>
          {departures.map((departure) => (
            <SelectItem key={departure.value} value={departure.value} disabled={departure.disabled}>
              {departure.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
