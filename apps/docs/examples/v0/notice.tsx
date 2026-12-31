"use client";

import { Notice } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid gap-3">
      <Notice>Download your map before going offline.</Notice>
      <Notice variant="warning">This route includes a seasonal ferry.</Notice>
      <Notice variant="error">The map could not be saved. Check your storage.</Notice>
    </div>
  );
}
