"use client";

import { Notice } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid gap-3">
      <Notice>Order cakes a day ahead.</Notice>
      <Notice variant="warning">We are running low on oat milk.</Notice>
      <Notice variant="error">The order was not sent. Check your connection.</Notice>
    </div>
  );
}
