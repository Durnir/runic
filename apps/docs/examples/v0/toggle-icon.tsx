"use client";

import { Toggle } from "@durnir/rushui";
import { IconLeaf, IconMilkOff, IconWheatOff } from "@tabler/icons-react";

export default function Example() {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">Diet</legend>
      <div className="flex gap-(--rush-gap)">
        <Toggle aria-label="Vegan" defaultPressed>
          <IconLeaf aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Gluten-free">
          <IconWheatOff aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Dairy-free">
          <IconMilkOff aria-hidden="true" />
        </Toggle>
      </div>
    </fieldset>
  );
}
