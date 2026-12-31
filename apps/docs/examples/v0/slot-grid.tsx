import { OpenSlot, Slot, SlotGrid, SlotGroup } from "@durnir/rushui";
import {
  IconFlame,
  IconHammer,
  IconLeaf,
  IconMedicalCross,
  IconShield,
  IconSkull,
  IconSun,
  IconSword,
  IconTarget,
} from "@tabler/icons-react";

// Data colours, with a lighter shade on dark surfaces. Each sits beside a name.
const classes = {
  Warrior: { color: "light-dark(#845c2f, #c69b6d)", Icon: IconSword },
  Paladin: { color: "light-dark(#a14170, #f48cba)", Icon: IconHammer },
  Hunter: { color: "light-dark(#4c6d03, #aad372)", Icon: IconTarget },
  Priest: { color: "light-dark(#4f5b66, #d5dbe0)", Icon: IconSun },
  Mage: { color: "light-dark(#026e85, #3fc7eb)", Icon: IconFlame },
  Warlock: { color: "light-dark(#5a57b8, #8788ee)", Icon: IconSkull },
  Druid: { color: "light-dark(#a24c03, #ff7c0a)", Icon: IconLeaf },
};
const roles = {
  tank: <IconShield role="img" aria-label="Tank" />,
  healer: <IconMedicalCross role="img" aria-label="Healer" />,
  damage: <IconSword role="img" aria-label="Damage" />,
};

type Member = [name: string, spec: string, kind: keyof typeof classes, role: keyof typeof roles];
const groups: Member[][] = [
  [
    ["Bram Holt", "Protection", "Warrior", "tank"],
    ["Corra Vane", "Protection", "Paladin", "tank"],
    ["Maren Stillwind", "Restoration", "Druid", "healer"],
    ["Edric Fane", "Holy", "Priest", "healer"],
    ["Wren Coldwater", "Restoration", "Druid", "healer"],
  ],
  [
    ["Oskar Thornbeck", "Fury", "Warrior", "damage"],
    ["Ilsa Marrow", "Fire", "Mage", "damage"],
    ["Juno Pell", "Affliction", "Warlock", "damage"],
    ["Dain Ashgrove-Underhill", "Beast Mastery", "Hunter", "damage"],
  ],
  [],
  [],
];

export default function Example() {
  return (
    <SlotGrid>
      {groups.map((members, index) => (
        <SlotGroup
          // biome-ignore lint/suspicious/noArrayIndexKey: groups are numbered
          key={index}
          label={`Group ${index + 1}`}
          count={`${members.length}/5`}
        >
          {members.map(([name, spec, kind, role]) => {
            const { color, Icon } = classes[kind];
            return (
              <Slot
                key={name}
                accent={color}
                media={<Icon aria-hidden="true" style={{ color }} />}
                title={name}
                subtitle={`${spec} ${kind}`}
                glyph={roles[role]}
              />
            );
          })}
          {Array.from({ length: 5 - members.length }, (_, open) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: open slots are interchangeable
            <OpenSlot key={open} />
          ))}
        </SlotGroup>
      ))}
    </SlotGrid>
  );
}
