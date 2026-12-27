"use client";

import { Toggle } from "@durnir/runic";
import { Bookmark } from "lucide-react";
import { useState } from "react";

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <Toggle variant="outline" pressed={saved} onPressedChange={setSaved}>
      <Bookmark aria-hidden="true" fill={saved ? "currentColor" : "none"} />
      Save route
    </Toggle>
  );
}
