"use client";

import { Kbd, KbdGroup } from "@durnir/rushui";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="grid max-w-sm gap-3 text-sm">
      <p>
        Press <Kbd>Esc</Kbd> to close the route map.
      </p>
      <p>
        Use{" "}
        <Kbd>
          <IconArrowLeft aria-hidden="true" />
          <span className="sr-only">Left arrow</span>
        </Kbd>{" "}
        and{" "}
        <Kbd>
          <IconArrowRight aria-hidden="true" />
          <span className="sr-only">Right arrow</span>
        </Kbd>{" "}
        to move between departures.
      </p>
      <p>
        Press{" "}
        <KbdGroup>
          <Kbd>Shift</Kbd>
          <Kbd>Enter</Kbd>
        </KbdGroup>{" "}
        to start a new line in your message.
      </p>
    </div>
  );
}
