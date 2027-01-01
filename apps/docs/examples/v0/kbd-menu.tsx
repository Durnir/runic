"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Kbd,
  KbdGroup,
} from "@durnir/rushui";

// Your app listens for these keys. aria-keyshortcuts tells screen readers about them,
// so the keys drawn on screen are hidden from them.
export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary" />}>Edit order</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem aria-keyshortcuts="+">
          Add another
          <DropdownMenuShortcut aria-hidden="true">
            <Kbd>+</Kbd>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem aria-keyshortcuts="-">
          Remove one
          <DropdownMenuShortcut aria-hidden="true">
            <Kbd>−</Kbd>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem aria-keyshortcuts="Shift+B">
          Split the bill
          <DropdownMenuShortcut aria-hidden="true">
            <KbdGroup>
              <Kbd>Shift</Kbd>
              <Kbd>B</Kbd>
            </KbdGroup>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
