"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Tabs defaultValue="table" orientation="vertical" className="w-full max-w-md gap-4">
      <TabsList aria-label="Booking details">
        <TabsTrigger value="table">Table</TabsTrigger>
        <TabsTrigger value="guests">Guests</TabsTrigger>
        <TabsTrigger value="notes">Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="table" className="grid content-start gap-1">
        <strong>Saturday at 10:30</strong>
        <span className="text-rush-secondary">Table 6 by the window, for 90 minutes.</span>
      </TabsContent>
      <TabsContent value="guests" className="grid content-start gap-1">
        <strong>Four adults, two children</strong>
        <span className="text-rush-secondary">One high chair at the end of the table.</span>
      </TabsContent>
      <TabsContent value="notes" className="grid content-start gap-1">
        <strong>One nut allergy</strong>
        <span className="text-rush-secondary">Keep their plates apart from the pastries.</span>
      </TabsContent>
    </Tabs>
  );
}
