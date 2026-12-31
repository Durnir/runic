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

const departures = [
  ["Oslo", "07:15", "A2"],
  ["Trondheim", "08:30", "B1"],
  ["Tromsø", "09:45", "A4"],
] as const;

export default function Example() {
  const [chosen, setChosen] = useState<string[]>(["Trondheim"]);
  return (
    <Table>
      <TableCaption>Morning departures from Bergen. Choose departures to compare.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col" className="w-10">
            <span className="sr-only">Compare</span>
          </TableHead>
          <TableHead scope="col">Destination</TableHead>
          <TableHead scope="col">Time</TableHead>
          <TableHead scope="col" className="text-right">
            Gate
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {departures.map(([city, time, gate]) => {
          const selected = chosen.includes(city);
          return (
            <TableRow key={city} data-state={selected ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Compare ${city}`}
                  checked={selected}
                  onCheckedChange={(on) =>
                    setChosen((current) =>
                      on ? [...current, city] : current.filter((name) => name !== city),
                    )
                  }
                />
              </TableCell>
              <TableCell>{city}</TableCell>
              <TableCell className="tabular-nums">{time}</TableCell>
              <TableCell className="text-right">{gate}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
