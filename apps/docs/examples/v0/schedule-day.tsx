"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  OpenSlot,
  Slot,
  SlotGrid,
  SlotGroup,
  useToast,
} from "@durnir/rushui";
import { IconArmchair, IconCoffee, IconToolsKitchen2 } from "@tabler/icons-react";
import { useRef, useState } from "react";

// Data colours, with a lighter shade on dark surfaces. Each one has an icon and a name.
const stations = [
  { name: "Bar", color: "light-dark(#026e85, #3fc7eb)", Icon: IconCoffee },
  { name: "Kitchen", color: "light-dark(#845c2f, #c69b6d)", Icon: IconToolsKitchen2 },
  { name: "Tables", color: "light-dark(#5a57b8, #8788ee)", Icon: IconArmchair },
];
const friday: { station: string; time: string; person?: string }[] = [
  { station: "Bar", time: "06:30 to 14:30", person: "Maja Lind" },
  { station: "Bar", time: "13:30 to 21:30", person: "Theo Marsh" },
  { station: "Kitchen", time: "07:00 to 15:00", person: "Jonas Okafor" },
  { station: "Kitchen", time: "14:00 to 20:30" },
  { station: "Tables", time: "10:15 to 16:15", person: "Priya Nair" },
  { station: "Tables", time: "11:00 to 17:00", person: "Nora Quinn" },
  { station: "Tables", time: "16:15 to 21:30" },
];
const evening = ["Ruben Castro", "Sam Whitlock"];

export default function Example() {
  const toast = useToast();
  const [shifts, setShifts] = useState(friday);
  const summary = useRef<HTMLParagraphElement>(null);
  const open = shifts.filter((shift) => !shift.person).length;
  const free = evening.filter((name) => shifts.every((shift) => shift.person !== name));

  function assign(index: number, person: string) {
    const { station, time } = shifts[index];
    // The button leaves with the open place, so focus moves to the summary.
    summary.current?.focus();
    setShifts(shifts.map((shift, at) => (at === index ? { ...shift, person } : shift)));
    const id = toast.add({
      // One id keeps this to a single toast, which undoes the latest change.
      id: "shift",
      type: "success",
      title: `${person} takes ${station.toLowerCase()}, ${time}`,
      timeout: 0,
      actionProps: {
        children: "Undo",
        onClick() {
          setShifts(shifts);
          toast.close(id);
        },
      },
    });
  }

  return (
    <div className="grid w-full gap-4">
      <div className="grid gap-1">
        <h3 className="text-lg font-bold tracking-tight">Friday 8 January</h3>
        <p ref={summary} tabIndex={-1} className="text-sm text-rush-secondary outline-none">
          {open === 0
            ? "Every shift has someone."
            : `${open} ${open === 1 ? "shift is" : "shifts are"} open.`}
        </p>
      </div>
      <SlotGrid>
        {stations.map(({ name, color, Icon }) => {
          const places = shifts.filter((shift) => shift.station === name);
          const filled = places.filter((shift) => shift.person).length;
          return (
            <SlotGroup key={name} label={name} count={`${filled}/${places.length}`}>
              {places.map((shift) =>
                shift.person ? (
                  <Slot
                    key={shift.time}
                    accent={color}
                    media={<Icon aria-hidden="true" />}
                    title={shift.person}
                    subtitle={shift.time}
                  />
                ) : (
                  <OpenSlot
                    key={shift.time}
                    className="flex-wrap justify-between gap-x-2 gap-y-1 py-1.5 whitespace-nowrap"
                  >
                    <span>
                      <span className="block font-semibold text-rush-ink">Open</span>
                      {shift.time}
                    </span>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button size="xs" variant="secondary" />}
                        aria-label={`Assign ${name.toLowerCase()}, ${shift.time}`}
                      >
                        Assign
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {free.map((person) => (
                          <DropdownMenuItem
                            key={person}
                            onClick={() => assign(shifts.indexOf(shift), person)}
                          >
                            {person}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </OpenSlot>
                ),
              )}
            </SlotGroup>
          );
        })}
      </SlotGrid>
    </div>
  );
}
