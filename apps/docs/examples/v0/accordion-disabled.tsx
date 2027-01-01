"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Accordion className="max-w-md">
      <AccordionItem value="hours">
        <AccordionTrigger>Opening hours</AccordionTrigger>
        <AccordionContent>
          We open at 07:00 on weekdays and at 08:00 on Saturday. We are closed on Sunday.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="access">
        <AccordionTrigger>Prams and wheelchairs</AccordionTrigger>
        <AccordionContent>
          The side door has no step. There is room for a pram or a wheelchair at every window table.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="garden" disabled>
        <AccordionTrigger>Garden tables (closed for the winter)</AccordionTrigger>
        <AccordionContent>Eight tables behind the café, first come, first served.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
