"use client";

import { Toggle } from "@durnir/rushui";
import { IconBookmark } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <Toggle pressed={saved} onPressedChange={setSaved}>
      <IconBookmark aria-hidden="true" fill={saved ? "currentColor" : "none"} />
      Save recipe
    </Toggle>
  );
}
