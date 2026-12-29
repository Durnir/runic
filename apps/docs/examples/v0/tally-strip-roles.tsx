"use client";

import { TallyCell, TallyStrip } from "@durnir/runic";
import { IconMedicalCross, IconShield, IconSword } from "@tabler/icons-react";

// Data colours, with a lighter shade on dark surfaces. Each sits beside a role name.
const roles = [
  {
    name: "Tanks",
    color: "light-dark(#845c2f, #c69b6d)",
    Icon: IconShield,
    roster: 2,
    waiting: 0,
    target: 2,
  },
  {
    name: "Healers",
    color: "light-dark(#a14170, #f48cba)",
    Icon: IconMedicalCross,
    roster: 3,
    waiting: 2,
    target: 4,
  },
  {
    name: "Damage",
    color: "light-dark(#026e85, #3fc7eb)",
    Icon: IconSword,
    roster: 10,
    waiting: 4,
    target: 14,
  },
];

/** Three wide cells, each with a line after its counts for what is still needed. */
export default function Example() {
  return (
    <TallyStrip aria-label="Roles" minCellWidth="9rem" className="w-full max-w-xl">
      {roles.map(({ name, color, Icon, roster, waiting, target }) => {
        const short = target - roster;
        return (
          <TallyCell
            key={name}
            accent={color}
            media={<Icon aria-hidden="true" style={{ color }} />}
            title={name}
            counts={[
              { value: roster, label: "on the roster" },
              { value: waiting, label: "waiting" },
            ]}
          >
            <span className="border-t border-dashed border-runic-border pt-1.5 text-xs text-runic-secondary">
              {short > 0 ? (
                <>
                  <span className="font-runic-mono font-medium text-runic-ink tabular-nums">
                    {short}
                  </span>{" "}
                  more needed
                </>
              ) : (
                "Full"
              )}
            </span>
          </TallyCell>
        );
      })}
    </TallyStrip>
  );
}
