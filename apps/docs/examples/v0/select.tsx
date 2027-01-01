"use client";

import {
  Field,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";

export default function Example() {
  const stations = [
    { value: "bar", label: "Bar" },
    { value: "kitchen", label: "Kitchen" },
    { value: "tables", label: "Tables" },
  ];
  return (
    <Field label="Station" className="w-full max-w-xs">
      <Select items={stations} defaultValue="bar" name="station">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {stations.map((station) => (
            <SelectItem key={station.value} value={station.value}>
              {station.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
