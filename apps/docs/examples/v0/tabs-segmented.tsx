"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";
import { IconClock, IconMapPin, IconToolsKitchen2 } from "@tabler/icons-react";

export default function Example() {
  return (
    <Tabs defaultValue="times" className="w-full max-w-sm gap-4">
      <TabsList aria-label="Saturday brunch">
        <TabsTrigger value="times">
          <IconClock aria-hidden="true" />
          Times
        </TabsTrigger>
        <TabsTrigger value="menu">
          <IconToolsKitchen2 aria-hidden="true" />
          Menu
        </TabsTrigger>
        <TabsTrigger value="place">
          <IconMapPin aria-hidden="true" />
          Find us
        </TabsTrigger>
      </TabsList>
      <TabsContent value="times">Served from 08:00 to 13:00. Last orders are at 12:45.</TabsContent>
      <TabsContent value="menu">
        Pancakes, baked eggs and filter coffee, or any pastry from the counter.
      </TabsContent>
      <TabsContent value="place">
        On Mill Lane, next to the bookshop. The side door has no step.
      </TabsContent>
    </Tabs>
  );
}
