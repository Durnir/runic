"use client";
import { Input as Primitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  /**
   * `sm` is 36px tall, to sit beside small buttons. Touch keeps a 44px height.
   * A number sets the native width in characters.
   */
  size?: "sm" | "default" | number;
};

export function Input({ className, size = "default", ...props }: InputProps) {
  return (
    <Primitive
      data-slot="input"
      data-size={typeof size === "number" ? "default" : size}
      size={typeof size === "number" ? size : undefined}
      className={cn(textField, className)}
      {...props}
    />
  );
}
