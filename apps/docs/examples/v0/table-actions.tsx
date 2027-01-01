"use client";

import {
  Button,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";
import { IconPencil, IconTrash } from "@tabler/icons-react";

const bookings = [
  { name: "Nina Price", guests: 6, time: "10:30" },
  { name: "Owen Hall", guests: 2, time: "11:15" },
  { name: "Farah Aziz", guests: 4, time: "12:45" },
];

export default function Example() {
  return (
    <div className="w-full max-w-md">
      <Table density="compact">
        <TableCaption>Saturday’s bookings.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Name</TableHead>
            <TableHead scope="col">Guests</TableHead>
            <TableHead scope="col">Time</TableHead>
            <TableHead scope="col" className="text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map(({ name, guests, time }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell className="tabular-nums">{guests}</TableCell>
              <TableCell className="tabular-nums">{time}</TableCell>
              <TableCell className="text-right">
                <div className="inline-flex gap-(--rush-gap)">
                  <Button variant="ghost" size="icon-xs" aria-label={`Edit booking for ${name}`}>
                    <IconPencil aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" size="icon-xs" aria-label={`Cancel booking for ${name}`}>
                    <IconTrash aria-hidden="true" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
