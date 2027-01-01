import { TallyCell, TallyStrip } from "@durnir/rushui";
import {
  IconFlame,
  IconHammer,
  IconLeaf,
  IconSkull,
  IconSun,
  IconSword,
  IconTarget,
} from "@tabler/icons-react";

const classes = [
  {
    name: "Warrior",
    color: "light-dark(#845c2f, #c69b6d)",
    Icon: IconSword,
    roster: 2,
    waiting: 1,
  },
  {
    name: "Paladin",
    color: "light-dark(#a14170, #f48cba)",
    Icon: IconHammer,
    roster: 1,
    waiting: 1,
  },
  {
    name: "Hunter",
    color: "light-dark(#4c6d03, #aad372)",
    Icon: IconTarget,
    roster: 1,
    waiting: 0,
  },
  { name: "Priest", color: "light-dark(#4f5b66, #d5dbe0)", Icon: IconSun, roster: 1, waiting: 1 },
  { name: "Mage", color: "light-dark(#026e85, #3fc7eb)", Icon: IconFlame, roster: 1, waiting: 1 },
  {
    name: "Warlock",
    color: "light-dark(#5a57b8, #8788ee)",
    Icon: IconSkull,
    roster: 0,
    waiting: 0,
  },
  { name: "Druid", color: "light-dark(#a24c03, #ff7c0a)", Icon: IconLeaf, roster: 2, waiting: 0 },
];

export default function Example() {
  return (
    <TallyStrip aria-label="Classes" minCellWidth="6rem" className="w-full">
      {classes.map(({ name, color, Icon, roster, waiting }) => (
        <TallyCell
          key={name}
          accent={color}
          media={<Icon aria-hidden="true" />}
          title={name}
          counts={[
            { value: roster, label: "on the roster" },
            { value: waiting, label: "waiting" },
          ]}
          emptyLabel="Nobody signed up"
        />
      ))}
    </TallyStrip>
  );
}
