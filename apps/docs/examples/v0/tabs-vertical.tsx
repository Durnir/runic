"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/runic";

export default function Example() {
  return (
    <Tabs defaultValue="itinerary" orientation="vertical" className="w-full max-w-md gap-4">
      <TabsList aria-label="Trip details">
        <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
        <TabsTrigger value="travellers">Travellers</TabsTrigger>
        <TabsTrigger value="luggage">Luggage</TabsTrigger>
      </TabsList>
      <TabsContent value="itinerary" className="grid content-start gap-1">
        <strong>Bergen to Oslo</strong>
        <span className="text-runic-secondary">Saturday, 07:15 to 14:05. Direct train.</span>
      </TabsContent>
      <TabsContent value="travellers" className="grid content-start gap-1">
        <strong>Two adults, one child</strong>
        <span className="text-runic-secondary">Seats 14A to 14C in carriage 4.</span>
      </TabsContent>
      <TabsContent value="luggage" className="grid content-start gap-1">
        <strong>Three bags and a pair of skis</strong>
        <span className="text-runic-secondary">Skis travel in the luggage rack by the doors.</span>
      </TabsContent>
    </Tabs>
  );
}
