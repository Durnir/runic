"use client";

import {
  Button,
  Label,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Switch,
} from "@durnir/rushui";
import { IconInfoCircle } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex items-center gap-1">
      <Label className="gap-3">
        <Switch name="bicycle" />
        Reserve a bicycle space
      </Label>
      <Popover>
        <PopoverTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label="About bicycle spaces" />}
        >
          <IconInfoCircle aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent side="top" align="start" className="p-4">
          <PopoverHeader>
            <PopoverTitle>Bicycle spaces</PopoverTitle>
            <PopoverDescription>
              Each train has a few spaces in the end carriage. Folding bicycles travel as luggage
              and need no space.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  );
}
