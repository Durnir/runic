"use client";

import { Kbd, KbdGroup } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-(--rush-gap) text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-rush bg-rush-muted px-3 py-2.5">
        Search docs
        <div className="flex flex-wrap items-center gap-2">
          <KbdGroup>
            <Kbd>
              <span aria-hidden="true">⌘</span>
              <span className="sr-only">Command</span>
            </Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <span className="text-rush-secondary">or</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-rush bg-rush-muted px-3 py-2.5">
        Close search
        <Kbd>Esc</Kbd>
      </div>
    </div>
  );
}
