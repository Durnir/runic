"use client";

import { Progress, ProgressLabel } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Progress value={null}>
        <ProgressLabel>Finding seats on the 16:25 to Bergen</ProgressLabel>
      </Progress>
      <p className="text-sm text-rush-secondary">This can take a few seconds.</p>
    </div>
  );
}
