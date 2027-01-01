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
      <DropdownMenuTrigger render={<Button variant="secondary" />}>Map view</DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-56">
        <DropdownMenuItem aria-keyshortcuts="+">
          Zoom in
          <DropdownMenuShortcut aria-hidden="true">
            <Kbd>+</Kbd>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem aria-keyshortcuts="-">
          Zoom out
          <DropdownMenuShortcut aria-hidden="true">
            <Kbd>−</Kbd>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem aria-keyshortcuts="Shift+L">
          Show my location
          <DropdownMenuShortcut aria-hidden="true">
            <KbdGroup>
              <Kbd>Shift</Kbd>
              <Kbd>L</Kbd>
            </KbdGroup>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
