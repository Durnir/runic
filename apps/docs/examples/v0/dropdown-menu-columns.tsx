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

const columns = ["Starts", "Station", "Hours"] as const;
type Column = (typeof columns)[number];

const shifts: ({ name: string } & Record<Column, string>)[] = [
  { name: "Maja Lind", Starts: "06:30", Station: "Bar", Hours: "8" },
  { name: "Jonas Okafor", Starts: "07:00", Station: "Kitchen", Hours: "8" },
  { name: "Priya Nair", Starts: "10:15", Station: "Tables", Hours: "6" },
];

export default function Example() {
  const [shown, setShown] = useState<Column[]>(["Starts", "Hours"]);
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
      <Table density="compact" aria-label="Friday’s shifts">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Name</TableHead>
            {visible.map((column) => (
              <TableHead key={column} scope="col">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shifts.map((shift) => (
            <TableRow key={shift.name}>
              <TableCell>{shift.name}</TableCell>
              {visible.map((column) => (
                <TableCell key={column} className="tabular-nums">
                  {shift[column]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
