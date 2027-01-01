"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Tabs defaultValue="menu" className="w-full max-w-sm">
      <TabsList variant="line" aria-label="Café">
        <TabsTrigger value="menu">Menu</TabsTrigger>
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="shifts">Weekly shifts</TabsTrigger>
      </TabsList>
      <TabsContent value="menu">Soup of the day is leek and potato, until 15:00.</TabsContent>
      <TabsContent value="orders">Table 4 is waiting for two flat whites.</TabsContent>
      <TabsContent value="shifts">Maja opens on Monday, and Jonas closes.</TabsContent>
    </Tabs>
  );
}
