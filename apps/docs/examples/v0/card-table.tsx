"use client";

import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";
import { useId } from "react";

const departures = [
  ["09:40", "Stockholm Strömkajen", "2"],
  ["12:10", "Rindö", "1"],
  ["14:30", "Stockholm Strömkajen", "2"],
];

export default function Example() {
  const title = useId();
  return (
    <Card className="w-full max-w-md">
      <div className="grid gap-1 p-4 pb-2">
        <h3 id={title} className="font-medium">
          Today from Vaxholm
        </h3>
        <p className="text-sm text-rush-secondary">Bicycles travel free on every departure.</p>
      </div>
      {/* Cells pad 8px, so 8px here lines the text up with the card’s 16px inset. */}
      <div className="px-2 pb-2">
        <Table aria-labelledby={title}>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Time</TableHead>
              <TableHead scope="col">To</TableHead>
              <TableHead scope="col" className="text-right">
                Pier
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {departures.map(([time, to, pier]) => (
              <TableRow key={time}>
                <TableCell className="tabular-nums">{time}</TableCell>
                <TableCell>{to}</TableCell>
                <TableCell className="text-right tabular-nums">{pier}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
