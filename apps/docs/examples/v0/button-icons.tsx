"use client";

import { Button } from "@durnir/rushui";
import { IconArrowsExchange, IconDownload, IconShare } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>
        <IconDownload aria-hidden="true" />
        Download tickets
      </Button>
      <Button variant="outline">
        <IconShare aria-hidden="true" />
        Share trip
      </Button>
      <Button variant="outline" size="icon" aria-label="Swap departure and arrival">
        <IconArrowsExchange aria-hidden="true" />
      </Button>
    </div>
  );
}
