"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";

export default function Example() {
  return (
    <Tabs defaultValue="out" className="w-full max-w-xs">
      <TabsList aria-label="Journey">
        <TabsTrigger value="out">Outbound</TabsTrigger>
        <TabsTrigger value="back">Return</TabsTrigger>
      </TabsList>
      <TabsContent value="out">Bergen to Oslo · 07:15</TabsContent>
      <TabsContent value="back">Oslo to Bergen · 17:30</TabsContent>
    </Tabs>
  );
}
