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
      <PopoverTrigger render={<Button variant="secondary" />}>Allergens</PopoverTrigger>
      <PopoverContent className="p-4">
        <PopoverHeader>
          <PopoverTitle>Almond croissant</PopoverTitle>
          <PopoverDescription>
            Contains almonds, wheat, milk and eggs. Baked in a kitchen that also uses sesame.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}
