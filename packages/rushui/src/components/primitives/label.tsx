import type * as React from "react";
import { cn } from "../../classes.js";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: htmlFor is passed through props
    <label
      data-slot="label"
      className={cn(
        "inline-flex items-center gap-3 pointer-coarse:min-h-11 font-rush text-(length:--rush-control-text) leading-snug font-semibold select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
