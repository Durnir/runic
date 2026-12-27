"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/runic";

export default function Example() {
  return (
    <Table>
      <TableCaption>Morning departures from Bergen</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Destination</TableHead>
          <TableHead scope="col">Time</TableHead>
          <TableHead scope="col" className="text-right">
            Gate
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ["Oslo", "07:15", "A2"],
          ["Trondheim", "08:30", "B1"],
          ["Tromsø", "09:45", "A4"],
        ].map(([city, time, gate]) => (
          <TableRow key={city}>
            <TableCell>{city}</TableCell>
            <TableCell className="tabular-nums">{time}</TableCell>
            <TableCell className="text-right">{gate}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
