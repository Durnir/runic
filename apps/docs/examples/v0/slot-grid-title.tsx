import { Slot, SlotGrid, SlotGroup } from "@durnir/rushui";
import { IconMedicalCross, IconShield, IconSword } from "@tabler/icons-react";
import type { CSSProperties } from "react";

// Data colours, with a lighter shade on dark surfaces.
const party = [
  { name: "Bram Holt", spec: "Protection Warrior", color: "light-dark(#845c2f, #c69b6d)" },
  { name: "Maren Stillwind", spec: "Restoration Druid", color: "light-dark(#a24c03, #ff7c0a)" },
  { name: "Ilsa Marrow", spec: "Fire Mage", color: "light-dark(#026e85, #3fc7eb)" },
];
const glyphs = [
  <IconShield key="tank" role="img" aria-label="Tank" />,
  <IconMedicalCross key="healer" role="img" aria-label="Healer" />,
  <IconSword key="damage" role="img" aria-label="Damage" />,
];

/** Each name takes its class colour through `titleClassName`, beside the matching edge. */
export default function Example() {
  return (
    <SlotGrid className="w-full max-w-xs">
      <SlotGroup label="Party" count="3/3">
        {party.map((member, index) => (
          <Slot
            key={member.name}
            accent={member.color}
            style={{ "--member": member.color } as CSSProperties}
            titleClassName="text-(--member)"
            title={member.name}
            subtitle={member.spec}
            glyph={glyphs[index]}
          />
        ))}
      </SlotGroup>
    </SlotGrid>
  );
}
