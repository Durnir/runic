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

// Prices are in pence.
const bill = [
  { item: "Oat latte", count: 2, price: 390 },
  { item: "Earl Grey", count: 1, price: 320 },
  { item: "Flat white", count: 3, price: 340 },
];
const total = bill.reduce((sum, { count, price }) => sum + count * price, 0);
const pounds = (pence: number) => `£${(pence / 100).toFixed(2)}`;

export default function Example() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableCaption>Bill for table 7, with service included.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Item</TableHead>
            <TableHead scope="col" className="text-right">
              Quantity
            </TableHead>
            <TableHead scope="col" className="text-right">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bill.map(({ item, count, price }) => (
            <TableRow key={item}>
              <TableCell>{item}</TableCell>
              <TableCell className="text-right tabular-nums">{count}</TableCell>
              <TableCell className="text-right tabular-nums">{pounds(count * price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right tabular-nums">{pounds(total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
