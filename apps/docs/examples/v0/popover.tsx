"use client";

import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@durnir/rushui";

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Fare details</PopoverTrigger>
      <PopoverContent className="p-4">
        <PopoverHeader>
          <PopoverTitle>Flexible fare</PopoverTitle>
          <PopoverDescription>
            Change your departure up to one hour before boarding. Fare differences may apply.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}
