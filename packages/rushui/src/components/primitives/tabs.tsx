"use client";

import { Tabs as Primitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../classes.js";

export function Tabs({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="tabs"
      className={cn("flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
}

export const tabsListVariants = cva(
  "rush-tabs relative isolate inline-flex w-fit max-w-full items-stretch text-rush-secondary data-[orientation=vertical]:flex-col",
  {
    variants: {
      /**
       * `default` sets each tab on a tile, and the lead fill slides to the selected
       * one. `line` sets plain tabs over a hairline, with a bar that moves to the
       * selected tab.
       */
      variant: {
        default: "",
        line: "gap-5 border-rush-border data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-e",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function TabsList({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: Primitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    /** `sm` is 36px tall, to sit beside small buttons. Touch keeps a 44px height. */
    size?: "sm" | "default";
  }) {
  return (
    <Primitive.List
      data-slot="tabs-list"
      data-variant={variant}
      data-size={size}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <Primitive.Indicator
        data-slot="tabs-indicator"
        className="rush-indicator pointer-events-none absolute"
      />
    </Primitive.List>
  );
}

export function TabsTrigger({ className, children, ...props }: Primitive.Tab.Props) {
  return (
    <Primitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "rush-control rush-tab relative inline-flex cursor-pointer items-center font-rush whitespace-nowrap data-disabled:pointer-events-none data-disabled:opacity-50 pointer-coarse:min-h-11 [&_svg]:pointer-events-none [&_svg]:size-5",
        className,
      )}
      {...props}
    >
      {/* The label sits above the sliding fill. */}
      <span className="rush-tab-label">{children}</span>
    </Primitive.Tab>
  );
}

export function TabsContent({ className, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 font-rush text-sm", className)}
      {...props}
    />
  );
}
