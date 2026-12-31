"use client";

import { Button, Progress, ProgressLabel, ProgressValue } from "@durnir/rushui";

import { useState } from "react";

export default function Example() {
  const [value, setValue] = useState(60);
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Progress value={value}>
        <ProgressLabel>Map download</ProgressLabel>
        <ProgressValue />
      </Progress>
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => setValue(0)}>
          Reset
        </Button>
        <Button size="sm" disabled={value === 100} onClick={() => setValue(value + 20)}>
          Advance
        </Button>
      </div>
    </div>
  );
}
