"use client";

import {
  Label,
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
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="port">Departure port</Label>
      <Select items={ports} defaultValue="bgo" name="port">
        <SelectTrigger id="port" className="w-full">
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
    </div>
  );
}
