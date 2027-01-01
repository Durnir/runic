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
  const ports = [
    { value: "bgo", label: "Bergen" },
    { value: "osl", label: "Oslo" },
    { value: "tos", label: "Tromsø" },
  ];
  return (
    <Field label="Departure port" className="w-full max-w-xs">
      <Select items={ports} defaultValue="bgo" name="port">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ports.map((port) => (
            <SelectItem key={port.value} value={port.value}>
              {port.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
