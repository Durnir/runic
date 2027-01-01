"use client";

import {
  Field,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";

const times = [
  { value: "09:00", label: "09:00" },
  { value: "10:30", label: "10:30" },
  { value: "12:00", label: "12:00, fully booked", disabled: true },
  { value: "13:30", label: "13:30" },
];

export default function Example() {
  return (
    <Field label="Table on Saturday" className="w-full max-w-xs">
      <Select items={times} name="time">
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose a time" />
        </SelectTrigger>
        <SelectContent>
          {times.map((time) => (
            <SelectItem key={time.value} value={time.value} disabled={time.disabled}>
              {time.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
