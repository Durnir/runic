"use client";

import { Badge } from "@durnir/rushui";

export default function Example() {
  return (
    <>
      <Badge>Special</Badge>
      <Badge variant="outline">Vegan</Badge>
      <Badge variant="success">Ready</Badge>
      <Badge variant="warning">Running low</Badge>
      <Badge variant="destructive">Sold out</Badge>
    </>
  );
}
