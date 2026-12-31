import { OpenSlot, Slot, SlotGrid, SlotGroup } from "@durnir/rushui";
import { IconMedicalCross, IconShield, IconSword } from "@tabler/icons-react";

const colors = [
  "light-dark(#845c2f, #c69b6d)",
  "light-dark(#a14170, #f48cba)",
  "light-dark(#4c6d03, #aad372)",
  "light-dark(#026e85, #3fc7eb)",
  "light-dark(#5a57b8, #8788ee)",
];
const names = [
  "Alder Corrin",
  "Bryn Juniper",
  "Calla Quarry",
  "Doran Yarrow",
  "Elsa Gale",
  "Faro Nash",
  "Gwen Emberly",
  "Harl Larkin",
  "Iver Sallow",
  "Jessa Barlow",
  "Kell Iles",
  "Lorne Brightwater",
  "Mira Greywell",
  "Nils Northcott",
  "Orla Underhill",
  "Pell Drummond",
  "Runa Keld",
  "Sten Ashvale",
  "Tova Ironside",
  "Ulf Pryor",
  "Vida Whitlock",
  "Wynn Frost",
  "Yara Moran",
  "Zeke Dunmore",
  "Ada Kestrel",
  "Beck Ravensworth",
  "Cora Ambrose",
  "Dag Hearn",
  "Eira Orme",
  "Finn Fairholt",
  "Greta Marsh",
];
const role = (index: number) =>
  index < 4
    ? { glyph: <IconShield role="img" aria-label="Tank" />, spec: "Guardian" }
    : index < 14
      ? { glyph: <IconMedicalCross role="img" aria-label="Healer" />, spec: "Mender" }
      : { glyph: <IconSword role="img" aria-label="Damage" />, spec: "Striker" };

/** A 40-slot roster: eight groups of five in compact slots. */
export default function Example() {
  return (
    <SlotGrid density="compact">
      {Array.from({ length: 8 }, (_, group) => {
        const members = names.slice(group * 5, group * 5 + 5);
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: groups are numbered
          <SlotGroup key={group} label={`Group ${group + 1}`} count={`${members.length}/5`}>
            {members.map((name, index) => {
              const position = group * 5 + index;
              const { glyph, spec } = role(position);
              return (
                <Slot
                  key={name}
                  accent={colors[position % colors.length]}
                  title={name}
                  subtitle={spec}
                  glyph={glyph}
                />
              );
            })}
            {Array.from({ length: 5 - members.length }, (_, open) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: open slots are interchangeable
              <OpenSlot key={open} />
            ))}
          </SlotGroup>
        );
      })}
    </SlotGrid>
  );
}
