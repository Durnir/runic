"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";
import { IconColumns3 } from "@tabler/icons-react";
import { useState } from "react";

const columns = ["Departs", "Pier", "Seats left"] as const;
type Column = (typeof columns)[number];

const crossings: ({ to: string } & Record<Column, string>)[] = [
  { to: "Vaxholm", Departs: "07:30", Pier: "3", "Seats left": "42" },
  { to: "Sandhamn", Departs: "09:40", Pier: "1", "Seats left": "8" },
  { to: "Utö", Departs: "11:05", Pier: "2", "Seats left": "61" },
];

export default function Example() {
  const [shown, setShown] = useState<Column[]>(["Departs", "Seats left"]);
  const visible = columns.filter((column) => shown.includes(column));
  return (
    <div className="grid w-full max-w-lg gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="secondary" size="sm" className="justify-self-end" />}
        >
          <IconColumns3 aria-hidden="true" />
          Columns
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" density="compact">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Show columns</DropdownMenuLabel>
            {columns.map((column) => (
              <DropdownMenuCheckboxItem
                key={column}
                checked={shown.includes(column)}
                onCheckedChange={(on) =>
                  setShown((current) =>
                    on ? [...current, column] : current.filter((other) => other !== column),
                  )
                }
              >
                {column}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <Table density="compact" aria-label="Crossings">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">To</TableHead>
            {visible.map((column) => (
              <TableHead key={column} scope="col">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {crossings.map((crossing) => (
            <TableRow key={crossing.to}>
              <TableCell>{crossing.to}</TableCell>
              {visible.map((column) => (
                <TableCell key={column} className="tabular-nums">
                  {crossing[column]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
