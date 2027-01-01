"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";

const hours = [
  ["Monday to Thursday", "07:00 to 17:00"],
  ["Friday", "07:00 to 21:00"],
  ["Saturday", "08:00 to 21:00"],
  ["Sunday", "Closed"],
];

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Opening hours</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Opening hours</DialogTitle>
          <DialogDescription>The kitchen closes an hour before the café.</DialogDescription>
        </DialogHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Day</TableHead>
              <TableHead>Open</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {hours.map(([day, open]) => (
              <TableRow key={day}>
                <TableCell>{day}</TableCell>
                <TableCell className="tabular-nums">{open}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}
