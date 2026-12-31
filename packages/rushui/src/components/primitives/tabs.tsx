"use client";

import { Tabs as Primitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../classes.js";

export function Tabs({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="tabs"
      className={cn("flex gap-2 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
}

export const tabsListVariants = cva(
  "rush-tabs relative isolate font-medium inline-flex w-fit items-stretch text-rush-secondary data-[orientation=vertical]:flex-col",
  {
    variants: {
      /**
       * `default` sets segmented tabs on a tray, with the accent stroke under the
       * selected tab. `line` sets plain tabs over a hairline, with a bar that moves
       * to the selected tab.
       */
      variant: {
        default: "rush-groove rounded-[calc(var(--rush-button-radius)_+_3px)] bg-rush-muted",
        line: "gap-5 border-rush-border data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-e",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: Primitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <Primitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <Primitive.Indicator
        data-slot="tabs-indicator"
        className="rush-indicator pointer-events-none absolute -z-10"
      />
    </Primitive.List>
  );
}

export function TabsTrigger({ className, ...props }: Primitive.Tab.Props) {
  return (
    <Primitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "rush-control rush-tab relative inline-flex min-h-7 cursor-pointer items-center justify-center gap-1.5 border border-transparent font-rush text-sm whitespace-nowrap hover:text-rush-ink data-active:font-semibold data-[orientation=vertical]:justify-start data-disabled:pointer-events-none data-disabled:opacity-50 pointer-coarse:min-h-11 [&_svg]:pointer-events-none [&_svg]:size-4",
        className,
      )}
      {...props}
    />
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
