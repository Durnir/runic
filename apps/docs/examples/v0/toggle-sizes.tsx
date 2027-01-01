"use client";

import { Toggle } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Toggle size="sm">Small</Toggle>
      <Toggle defaultPressed>Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </div>
  );
}
