"use client";

import {
  Button,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";
import { useState } from "react";

const bicycles = [
  { value: "0", label: "No bicycles" },
  { value: "1", label: "1 bicycle" },
  { value: "2", label: "2 bicycles" },
  { value: "3", label: "3 bicycles" },
];

export default function Example() {
  const [submitted, setSubmitted] = useState("");
  return (
    <form
      className="grid w-full max-w-xs gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(`Sent bicycles=${data.get("bicycles")}`);
      }}
    >
      <Label htmlFor="bicycles">Bicycles</Label>
      <div className="flex gap-2">
        <Select items={bicycles} defaultValue="1" name="bicycles">
          <SelectTrigger id="bicycles" size="sm" className="flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent density="compact">
            {bicycles.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit" size="sm" variant="secondary">
          Update booking
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-rush-secondary">
        {submitted}
      </p>
    </form>
  );
}
