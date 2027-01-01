"use client";

import { Field } from "@base-ui/react/field";
import type { ComponentProps } from "react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <Field.Control
      data-slot="textarea"
      className={cn(textField, "min-h-24 resize-y", className)}
      // The control takes its name and messages from a surrounding Field.
      render={<textarea {...props} />}
    />
  );
}
