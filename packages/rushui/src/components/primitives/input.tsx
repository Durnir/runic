"use client";
import { Input as Primitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <Primitive data-slot="input" className={cn(textField, className)} {...props} />;
}
