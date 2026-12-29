"use client";

import { Slot, SlotGrid, SlotGroup } from "@durnir/runic";
import { IconMedicalCross, IconShield, IconSword } from "@tabler/icons-react";
import { type ReactNode, useState } from "react";

const places = 2;
const bench = [
  { id: "sorrel", name: "Sorrel Kade", spec: "Mender", color: "light-dark(#a24c03, #ff7c0a)" },
  { id: "hollis", name: "Hollis Brack", spec: "Guardian", color: "light-dark(#845c2f, #c69b6d)" },
  { id: "tamsin", name: "Tamsin Reedfall", spec: "Striker", color: "light-dark(#026e85, #3fc7eb)" },
  {
    id: "astrid",
    name: "Astrid Fenn",
    spec: "Striker",
    color: "light-dark(#5a57b8, #8788ee)",
    away: "away until Friday",
  },
];
const glyphs: Record<string, ReactNode> = {
  Guardian: <IconShield role="img" aria-label="Tank" />,
  Mender: <IconMedicalCross role="img" aria-label="Healer" />,
  Striker: <IconSword role="img" aria-label="Damage" />,
};

/** Selection kept in state: once both places are filled, the other slots wait. */
export default function Example() {
  const [chosen, setChosen] = useState(["sorrel"]);
  const full = chosen.length >= places;
  return (
    <div className="grid w-full max-w-sm gap-3">
      <SlotGrid>
        <SlotGroup label="Bench" count={`${chosen.length}/${places}`}>
          {bench.map((member) => {
            const checked = chosen.includes(member.id);
            return (
              <Slot
                key={member.id}
                selectable
                name="bench"
                value={member.id}
                checked={checked}
                disabled={Boolean(member.away) || (full && !checked)}
                onCheckedChange={(next) =>
                  setChosen((current) =>
                    next ? [...current, member.id] : current.filter((id) => id !== member.id),
                  )
                }
                accent={member.color}
                title={member.name}
                subtitle={member.away ? `${member.spec}, ${member.away}` : member.spec}
                glyph={glyphs[member.spec]}
              />
            );
          })}
        </SlotGroup>
      </SlotGrid>
      <p role="status" className="text-xs text-runic-secondary">
        {chosen.length} of {places} open places chosen.
        {full && " Clear one to choose someone else."}
      </p>
    </div>
  );
}
