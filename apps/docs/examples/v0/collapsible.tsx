"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Collapsible className="w-full max-w-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>Order for table 2</strong>
        <CollapsibleTrigger>3 items</CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="grid gap-(--rush-gap) pt-2">
          {[
            ["Pot of Earl Grey", "£3.20"],
            ["Oat latte", "£3.90"],
            ["Cheese scone", "£3.10"],
          ].map(([item, price]) => (
            <li
              key={item}
              className="flex items-center justify-between rounded-rush bg-rush-muted px-3 py-2"
            >
              {item}
              <span className="font-rush-mono text-xs">{price}</span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
