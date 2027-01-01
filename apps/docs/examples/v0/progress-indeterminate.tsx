"use client";

import { Progress, ProgressLabel } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Progress value={null}>
        <ProgressLabel>Finding cover for Friday evening</ProgressLabel>
      </Progress>
      <p className="text-sm text-rush-secondary">This can take a few seconds.</p>
    </div>
  );
}
