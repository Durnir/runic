"use client";

import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <TooltipProvider delay={250}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button variant="secondary" aria-pressed={saved} onClick={() => setSaved(!saved)} />
          }
        >
          {saved ? "Saved" : "Save recipe"}
        </TooltipTrigger>
        <TooltipContent>{saved ? "Remove from favourites" : "Add to favourites"}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
