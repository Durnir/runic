"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Accordion defaultValue={["boarding"]} className="max-w-md">
      <AccordionItem value="boarding">
        <AccordionTrigger>When does boarding start?</AccordionTrigger>
        <AccordionContent>
          Boarding opens 30 minutes before departure. Have your ticket ready at the gate.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="bikes">
        <AccordionTrigger>Can I bring a bicycle?</AccordionTrigger>
        <AccordionContent>
          Reserve a bicycle space when you book. Look for the bicycle symbol on your carriage.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="changes">
        <AccordionTrigger>Can I change my departure?</AccordionTrigger>
        <AccordionContent>
          Flexible tickets can be changed up to one hour before departure.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
