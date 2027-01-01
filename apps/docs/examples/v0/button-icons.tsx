"use client";

import { Button } from "@durnir/rushui";
import { IconArrowsExchange, IconDownload, IconShare } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button lead={<IconDownload />}>Download schedule</Button>
      <Button variant="secondary" lead={<IconShare />}>
        Share week
      </Button>
      <Button variant="secondary" size="icon" aria-label="Swap shifts">
        <IconArrowsExchange aria-hidden="true" />
      </Button>
    </div>
  );
}
