"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";

const fares = [
  { ticket: "Adult", count: 2, price: 155 },
  { ticket: "Youth, 7 to 19", count: 1, price: 105 },
  { ticket: "Bicycle", count: 1, price: 40 },
];
const total = fares.reduce((sum, { count, price }) => sum + count * price, 0);

export default function Example() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableCaption>
          Fare for the 09:40 from Strömkajen to Sandhamn, in Swedish kronor.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Ticket</TableHead>
            <TableHead scope="col" className="text-right">
              Quantity
            </TableHead>
            <TableHead scope="col" className="text-right">
              Price
            </TableHead>
            <TableHead scope="col" className="text-right">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fares.map(({ ticket, count, price }) => (
            <TableRow key={ticket}>
              <TableCell>{ticket}</TableCell>
              <TableCell className="text-right tabular-nums">{count}</TableCell>
              <TableCell className="text-right tabular-nums">{price} kr</TableCell>
              <TableCell className="text-right tabular-nums">{count * price} kr</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right tabular-nums">{total} kr</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
