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
  { name: "Ingrid Dahl", to: "Vaxholm", time: "08:15" },
  { name: "Mikael Berg", to: "Sandhamn", time: "09:40" },
  { name: "Sanna Lind", to: "Utö", time: "11:05" },
];

export default function Example() {
  return (
    <div className="w-full max-w-md">
      <Table density="compact">
        <TableCaption>Saturday’s bookings.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Passenger</TableHead>
            <TableHead scope="col">To</TableHead>
            <TableHead scope="col">Departs</TableHead>
            <TableHead scope="col" className="text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map(({ name, to, time }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>{to}</TableCell>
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
