"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Accordion className="max-w-md">
      <AccordionItem value="timetable">
        <AccordionTrigger>Sandhamn timetable</AccordionTrigger>
        <AccordionContent>
          Boats leave Strömkajen several times a day in summer and twice a day in winter.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="luggage">
        <AccordionTrigger>Bicycles and luggage</AccordionTrigger>
        <AccordionContent>
          Leave bicycles on the rack at the bow. Large bags go on the shelves by the door.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="cafe" disabled>
        <AccordionTrigger>Café on board (closed for the winter)</AccordionTrigger>
        <AccordionContent>Coffee, cinnamon buns and sandwiches on every sailing.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
