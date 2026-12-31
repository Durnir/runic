import type { ComponentProps } from "react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textField, "min-h-24 resize-y py-2", className)}
      {...props}
    />
  );
}
