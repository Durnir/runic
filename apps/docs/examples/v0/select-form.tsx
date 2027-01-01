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

const guests = [
  { value: "2", label: "2 guests" },
  { value: "3", label: "3 guests" },
  { value: "4", label: "4 guests" },
  { value: "5", label: "5 guests" },
];

export default function Example() {
  const [submitted, setSubmitted] = useState("");
  return (
    <form
      className="grid w-full max-w-xs gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(`Sent guests=${data.get("guests")}`);
      }}
    >
      <Label htmlFor="guests">Guests</Label>
      <div className="flex gap-2">
        <Select items={guests} defaultValue="2" name="guests">
          <SelectTrigger id="guests" size="sm" className="flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent density="compact">
            {guests.map((option) => (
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
