"use client";

import { Button } from "@durnir/rushui";
import { IconArrowsExchange, IconDownload, IconShare } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button lead={<IconDownload />}>Download tickets</Button>
      <Button variant="secondary" lead={<IconShare />}>
        Share trip
      </Button>
      <Button variant="secondary" size="icon" aria-label="Swap departure and arrival">
        <IconArrowsExchange aria-hidden="true" />
      </Button>
    </div>
  );
}
