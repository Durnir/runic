"use client";

import { Button, useToast } from "@durnir/rushui";
import { useState } from "react";

const orders = [
  { table: "Table 4", items: "two flat whites and a croissant" },
  { table: "Table 2", items: "an oat latte" },
  { table: "Table 7", items: "a pot of Earl Grey" },
];

export default function Example() {
  const toast = useToast();
  const [next, setNext] = useState(0);
  const order = orders[next];
  function serve() {
    setNext((next + 1) % orders.length);
    const id = toast.add({
      // One id keeps this to a single toast, which always undoes the latest order.
      id: "served",
      title: `${order.table} served`,
      // Stays until someone closes it, so there is always time to undo.
      timeout: 0,
      actionProps: {
        children: "Undo",
        onClick() {
          setNext(next);
          toast.close(id);
        },
      },
    });
  }
  return (
    <div className="grid justify-items-center gap-3">
      <p className="text-sm">
        Next: {order.items} for {order.table.toLowerCase()}.
      </p>
      <Button variant="secondary" onClick={serve}>
        Mark as served
      </Button>
    </div>
  );
}
