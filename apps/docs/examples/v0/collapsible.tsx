"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@durnir/runic";
import { IconChevronDown } from "@tabler/icons-react";

export default function Example() {
  return (
    <Collapsible className="w-full max-w-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>Bergen to Oslo</strong>
        <CollapsibleTrigger className="group text-runic-signal">
          3 stops{" "}
          <IconChevronDown aria-hidden="true" className="size-4 group-aria-expanded:rotate-180" />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="pt-2 text-runic-secondary">
          {[
            ["Voss", "08:30"],
            ["Finse", "10:15"],
            ["Geilo", "11:08"],
          ].map(([station, time]) => (
            <li
              key={station}
              className="flex justify-between border-t border-dashed border-runic-border py-2"
            >
              {station}
              <span className="font-runic-mono text-xs">{time}</span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
