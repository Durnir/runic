"use client";

import { Checklist, ChecklistGroup, ChecklistItem, type ChecklistState } from "@durnir/rushui";

// One set of words for the legend and for what screen readers hear before each item.
const words: Record<ChecklistState, string> = {
  done: "Ready",
  partial: "Some ready",
  missing: "Not ready",
};

const items: { name: string; state: ChecklistState; detail: string }[] = [
  { name: "Fire resistance gear", state: "done", detail: "2/2" },
  { name: "Healing potions", state: "done", detail: "20/20" },
  { name: "Flasks", state: "partial", detail: "12 of 20" },
  { name: "Attunement", state: "missing", detail: "3 to go" },
];

export default function Example() {
  const ready = items.filter((item) => item.state === "done").length;
  return (
    <Checklist className="w-full max-w-sm" legend={words} legendLabel="What the marks mean">
      <ChecklistGroup title="Before the first pull" summary={`${ready}/${items.length}`} level={4}>
        {items.map((item) => (
          <ChecklistItem
            key={item.name}
            state={item.state}
            stateLabel={words[item.state]}
            detail={item.detail}
          >
            {item.name}
          </ChecklistItem>
        ))}
      </ChecklistGroup>
    </Checklist>
  );
}
