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

const shifts = [
  ["06:30", "Maja Lind", "8"],
  ["07:00", "Jonas Okafor", "8"],
  ["10:15", "Priya Nair", "6"],
];

export default function Example() {
  const title = useId();
  return (
    <Card className="w-full max-w-md">
      <div className="grid gap-1 p-4 pb-2">
        <h3 id={title} className="font-medium">
          Friday’s early shifts
        </h3>
        <p className="text-sm text-rush-secondary">Everyone takes a 30 minute break.</p>
      </div>
      <div className="px-4 pb-4">
        <Table density="compact" aria-labelledby={title}>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Starts</TableHead>
              <TableHead scope="col">Name</TableHead>
              <TableHead scope="col" className="text-right">
                Hours
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shifts.map(([time, name, hours]) => (
              <TableRow key={time}>
                <TableCell className="tabular-nums">{time}</TableCell>
                <TableCell>{name}</TableCell>
                <TableCell className="text-right tabular-nums">{hours}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
