"use client";

import { Button, Notice } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Notice
        action={
          <Button size="sm" variant="secondary">
            Share schedule
          </Button>
        }
      >
        Next week’s schedule is ready. Share it so everyone can see their shifts.
      </Notice>
      <Notice
        variant="warning"
        action={
          <Button size="sm" variant="secondary">
            Assign Elif
          </Button>
        }
      >
        Friday evening has nobody in the kitchen. Elif is free from 14:00.
      </Notice>
    </div>
  );
}
