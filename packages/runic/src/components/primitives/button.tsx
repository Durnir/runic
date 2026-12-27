"use client";

// Adapted from shadcn/ui's Base UI Button. See NOTICE.
import { Button as Primitive } from "@base-ui/react/button";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "../../button-variants.js";
import { cn } from "../../classes.js";
export type ButtonProps = Omit<Primitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string };
export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <Primitive
      data-slot="button"
      data-runic-variant={variant ?? "primary"}
      className={cn("runic-control runic-button", buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
