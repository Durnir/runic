"use client";

import { Field as Primitive } from "@base-ui/react/field";
import { IconAlertCircle } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { cn } from "../../classes.js";

export type FieldProps = Omit<Primitive.Root.Props, "children"> & {
  /** The control’s name, set inside the tile above the value. */
  label: ReactNode;
  /**
   * A short value or icon in a second tile, such as a unit or the characters
   * left. It fills while the field is in use. Leave it out around a Select or
   * Combobox, which bring their own.
   */
  lead?: ReactNode;
  /** A hint under the field. Screen readers read it with the control. */
  description?: ReactNode;
  /** What to fix. Marks the control as invalid and replaces nothing: the hint stays. */
  error?: ReactNode;
  /** One Input, Textarea, SelectTrigger inside a Select, or ComboboxInput inside a Combobox. */
  children?: ReactNode;
};

/** A control with its label inside the tile, an optional lead tile, a hint and an error. */
export function Field({
  label,
  lead,
  description,
  error,
  invalid,
  className,
  children,
  ...props
}: FieldProps) {
  const failed = invalid ?? Boolean(error);
  return (
    <Primitive.Root
      data-slot="field"
      invalid={failed}
      className={cn("rush-field font-rush text-rush-ink", className)}
      {...props}
    >
      <div
        data-slot="field-box"
        data-lead={lead != null ? "" : undefined}
        className="rush-field-box"
      >
        <Primitive.Label data-slot="field-label" className="rush-field-label">
          {label}
        </Primitive.Label>
        {children}
        {lead != null && (
          <span data-slot="field-lead" className="rush-field-lead">
            {lead}
          </span>
        )}
      </div>
      {description != null && (
        <Primitive.Description
          data-slot="field-description"
          className="text-sm text-rush-secondary"
        >
          {description}
        </Primitive.Description>
      )}
      {error != null && error !== false && (
        <Primitive.Error
          match
          data-slot="field-error"
          className="flex items-start gap-1.5 text-sm font-semibold text-rush-destructive [&>svg]:mt-px [&>svg]:size-4.5 [&>svg]:shrink-0"
        >
          <IconAlertCircle aria-hidden="true" />
          <span>{error}</span>
        </Primitive.Error>
      )}
    </Primitive.Root>
  );
}
