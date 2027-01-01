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
        <Switch name="offer" />
        Offer my shift
      </Label>
      <Popover>
        <PopoverTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label="About offering a shift" />}
        >
          <IconInfoCircle aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent side="top" align="start" className="p-4">
          <PopoverHeader>
            <PopoverTitle>Offering a shift</PopoverTitle>
            <PopoverDescription>
              Everyone who works the same station can take it. The shift stays yours until somebody
              does.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  );
}
