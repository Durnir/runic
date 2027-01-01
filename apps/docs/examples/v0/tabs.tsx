"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Tabs defaultValue="today" className="w-full max-w-xs">
      <TabsList aria-label="Shifts">
        <TabsTrigger value="today">Today</TabsTrigger>
        <TabsTrigger value="tomorrow">Tomorrow</TabsTrigger>
      </TabsList>
      <TabsContent value="today">Maja opens at 06:30.</TabsContent>
      <TabsContent value="tomorrow">Jonas opens at 07:30.</TabsContent>
    </Tabs>
  );
}
