"use client";

import {
  Button,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";
import { useEffect, useState } from "react";

const orders = [
  ["Two flat whites", "09:12"],
  ["Oat latte and a croissant", "09:14"],
  ["Pot of Earl Grey", "09:15"],
];

export default function Example() {
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (!loading) return;
    // Stands in for the request.
    const request = setTimeout(() => {
      setLoading(false);
      setChecked(true);
    }, 1500);
    return () => clearTimeout(request);
  }, [loading]);
  return (
    <div className="grid w-full max-w-sm gap-2 text-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 id="open-orders" className="font-semibold">
          Open orders
        </h3>
        <Button
          size="sm"
          variant="secondary"
          disabled={loading}
          focusableWhenDisabled
          onClick={() => setLoading(true)}
        >
          Refresh
        </Button>
      </div>
      <Table aria-labelledby="open-orders" aria-busy={loading}>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead className="text-end">Placed</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(([order, placed]) => (
            <TableRow key={order}>
              <TableCell>{order}</TableCell>
              <TableCell className="text-end font-rush-mono tabular-nums">{placed}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p role="status" className="flex min-h-5 items-center gap-2 text-rush-secondary">
        {loading && <Spinner aria-hidden="true" />}
        {loading ? "Checking for new orders…" : checked ? "No new orders since 09:15." : ""}
      </p>
    </div>
  );
}
