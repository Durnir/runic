"use client";

import {
  Checkbox,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";
import { useState } from "react";

const shifts = [
  ["Maja", "06:30", "8"],
  ["Jonas", "07:00", "8"],
  ["Priya", "10:15", "6"],
] as const;

export default function Example() {
  const [chosen, setChosen] = useState<string[]>(["Jonas"]);
  return (
    <Table>
      <TableCaption>Friday’s early shifts. Choose the ones to copy to next week.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col" className="w-10">
            <span className="sr-only">Copy</span>
          </TableHead>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Starts</TableHead>
          <TableHead scope="col" className="text-right">
            Hours
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {shifts.map(([name, time, hours]) => {
          const selected = chosen.includes(name);
          return (
            <TableRow key={name} data-state={selected ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Copy ${name}`}
                  checked={selected}
                  onCheckedChange={(on) =>
                    setChosen((current) =>
                      on ? [...current, name] : current.filter((other) => other !== name),
                    )
                  }
                />
              </TableCell>
              <TableCell>{name}</TableCell>
              <TableCell className="tabular-nums">{time}</TableCell>
              <TableCell className="text-right tabular-nums">{hours}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
