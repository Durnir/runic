"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Collapsible className="w-full max-w-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>Bergen to Oslo</strong>
        <CollapsibleTrigger>3 stops</CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="grid gap-(--rush-gap) pt-2">
          {[
            ["Voss", "08:30"],
            ["Finse", "10:15"],
            ["Geilo", "11:08"],
          ].map(([station, time]) => (
            <li
              key={station}
              className="flex items-center justify-between rounded-rush bg-rush-muted px-3 py-2"
            >
              {station}
              <span className="font-rush-mono text-xs">{time}</span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
