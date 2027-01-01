"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Accordion defaultValue={["booking"]} className="max-w-md">
      <AccordionItem value="booking">
        <AccordionTrigger>Do I need to book a table?</AccordionTrigger>
        <AccordionContent>
          Walk in any day. Book ahead for six people or more, or for brunch on Saturday.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="dogs">
        <AccordionTrigger>Can I bring my dog?</AccordionTrigger>
        <AccordionContent>
          Dogs on a lead are welcome at the tables by the door and in the garden.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="changes">
        <AccordionTrigger>Can I change my order?</AccordionTrigger>
        <AccordionContent>
          Yes, until the kitchen starts on it. Ask at the bar or ring the café.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
