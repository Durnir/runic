"use client";

import {
  Button,
  Notice,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@durnir/rushui";
import { useEffect, useRef, useState } from "react";

const orders = [
  ["Two flat whites", "Table 4", "09:12"],
  ["Oat latte and a croissant", "Table 2", "09:14"],
  ["Pot of Earl Grey", "Table 7", "09:15"],
];
const states = ["Loading", "Full", "Empty", "Failed"];

export default function Example() {
  // Your data decides this. Here you choose it, to compare the four.
  const [state, setState] = useState("Full");
  const [retrying, setRetrying] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!retrying) return;
    const request = setTimeout(() => {
      setRetrying(false);
      setState("Full");
    }, 1500);
    return () => clearTimeout(request);
  }, [retrying]);

  function retry() {
    setState("Loading");
    setRetrying(true);
    // The button leaves with the error, so focus moves to the list's title.
    title.current?.focus();
  }

  return (
    <div className="grid w-full max-w-lg gap-6">
      <ToggleGroup
        aria-label="State"
        size="sm"
        className="justify-self-center"
        value={[state]}
        onValueChange={([next]) => {
          if (!next) return;
          setRetrying(false);
          setState(next);
        }}
      >
        {states.map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <section aria-labelledby="orders-title" className="grid min-h-60 content-start gap-3">
        <h3 id="orders-title" ref={title} tabIndex={-1} className="font-semibold outline-none">
          Open orders
        </h3>
        <p role="status" className="sr-only">
          {state === "Loading" && "Loading open orders…"}
          {state === "Full" && `${orders.length} open orders`}
          {state === "Empty" && "No open orders"}
        </p>
        {(state === "Loading" || state === "Full") && (
          <Table aria-labelledby="orders-title" aria-busy={state === "Loading"}>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Order</TableHead>
                <TableHead scope="col">For</TableHead>
                <TableHead scope="col" className="text-end">
                  Placed
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map(([order, table, placed]) =>
                state === "Loading" ? (
                  <TableRow key={order} aria-hidden="true">
                    <TableCell className="w-3/5">
                      <Skeleton className="h-4 w-4/5" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-14" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="ms-auto h-4 w-10" />
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={order}>
                    <TableCell className="w-3/5 whitespace-normal">{order}</TableCell>
                    <TableCell>{table}</TableCell>
                    <TableCell className="text-end tabular-nums">{placed}</TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        )}
        {state === "Empty" && (
          <Notice variant="empty">
            <p className="font-semibold">No open orders</p>
            <p>New orders appear here as soon as someone places one.</p>
          </Notice>
        )}
        {state === "Failed" && (
          <Notice
            variant="error"
            role="alert"
            action={
              <Button size="sm" variant="secondary" onClick={retry}>
                Try again
              </Button>
            }
          >
            <p className="font-semibold">Open orders didn’t load</p>
            <p>Check the café’s connection. Orders are still being taken.</p>
          </Notice>
        )}
      </section>
    </div>
  );
}
