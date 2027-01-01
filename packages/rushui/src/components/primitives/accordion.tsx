"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "../../classes.js";

function Accordion<Value = string>({ className, ...props }: AccordionPrimitive.Root.Props<Value>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col gap-(--rush-gap) font-rush text-rush-ink", className)}
      {...props}
    />
  );
}

function AccordionItem({ ...props }: AccordionPrimitive.Item.Props) {
  return <AccordionPrimitive.Item data-slot="accordion-item" {...props} />;
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "rush-control rush-accordion-trigger flex-1 cursor-pointer text-start font-semibold touch-manipulation data-disabled:cursor-not-allowed",
          className,
        )}
        {...props}
      >
        <span data-slot="accordion-label" className="rush-accordion-label">
          {children}
        </span>
        <span data-slot="accordion-lead" className="rush-accordion-lead" aria-hidden="true">
          <IconChevronDown />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn("overflow-hidden rush-disclosure", className)}
      {...props}
    >
      <div className="min-h-0">
        <div className="rush-accordion-body [&_a]:underline [&_a]:underline-offset-2">
          {children}
        </div>
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
