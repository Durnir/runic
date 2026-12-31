"use client";

import { Badge } from "@durnir/rushui";

export default function Example() {
  return (
    <>
      <Badge>Express</Badge>
      <Badge variant="outline">Direct</Badge>
      <Badge variant="success">On time</Badge>
      <Badge variant="warning">Delayed</Badge>
      <Badge variant="destructive">Cancelled</Badge>
    </>
  );
}
