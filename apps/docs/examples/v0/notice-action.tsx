"use client";

import { Button, Notice } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Notice
        action={
          <Button size="sm" variant="secondary">
            Download map
          </Button>
        }
      >
        Coverage is patchy on the outer islands. Download the Utö map before you go.
      </Notice>
      <Notice
        variant="warning"
        action={
          <Button size="sm" variant="secondary">
            Change departure
          </Button>
        }
      >
        The 08:15 to Sandhamn has no bicycle spaces left. The 10:30 still has room.
      </Notice>
    </div>
  );
}
