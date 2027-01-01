"use client";

import { Button, OpenSlot, Slot, SlotGrid, SlotGroup } from "@durnir/rushui";
import { IconMedicalCross, IconShield, IconSword } from "@tabler/icons-react";
import { useState } from "react";

const crew = [
  { id: "bram", name: "Bram Holt", spec: "Guardian", color: "light-dark(#845c2f, #c69b6d)" },
  { id: "maren", name: "Maren Stillwind", spec: "Mender", color: "light-dark(#a24c03, #ff7c0a)" },
  { id: "ilsa", name: "Ilsa Marrow", spec: "Striker", color: "light-dark(#026e85, #3fc7eb)" },
  { id: "juno", name: "Juno Pell", spec: "Striker", color: "light-dark(#5a57b8, #8788ee)" },
];
const glyphs: Record<string, React.ReactNode> = {
  Guardian: <IconShield role="img" aria-label="Tank" />,
  Mender: <IconMedicalCross role="img" aria-label="Healer" />,
  Striker: <IconSword role="img" aria-label="Damage" />,
};

/** Each slot is the label of a real checkbox, so the form posts without JavaScript. */
export default function Example() {
  const [sent, setSent] = useState("");
  return (
    <form
      aria-label="Party"
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const chosen = new FormData(event.currentTarget).getAll("member");
        setSent(
          chosen.length ? `Would post member=${chosen.join(", member=")}` : "Nothing selected",
        );
      }}
    >
      <SlotGrid>
        <SlotGroup label="Party" count={`${crew.length}/5`}>
          {crew.map((member) => (
            <Slot
              key={member.id}
              selectable
              name="member"
              value={member.id}
              defaultChecked={member.id === "ilsa"}
              accent={member.color}
              title={member.name}
              subtitle={member.spec}
              glyph={glyphs[member.spec]}
            />
          ))}
          <OpenSlot />
        </SlotGroup>
      </SlotGrid>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="secondary" size="sm">
          Move selected to waiting
        </Button>
        <span role="status" className="text-xs text-rush-secondary">
          {sent}
        </span>
      </div>
    </form>
  );
}
