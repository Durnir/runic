"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";
import { useId } from "react";

export default function Example() {
  const reason = useId();
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Tabs defaultValue="breakfast" className="gap-4">
        <TabsList variant="line" aria-label="Weekday menu">
          <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
          <TabsTrigger value="brunch" disabled aria-describedby={reason}>
            Brunch
          </TabsTrigger>
          <TabsTrigger value="lunch">Lunch</TabsTrigger>
        </TabsList>
        <TabsContent value="breakfast">Porridge, toast and pastries until 11:30.</TabsContent>
        <TabsContent value="brunch">Pancakes and baked eggs until 13:00.</TabsContent>
        <TabsContent value="lunch">Soup, salads and toasties until 15:00.</TabsContent>
      </Tabs>
      <p id={reason} className="text-sm text-rush-secondary">
        Brunch is served on Saturday only.
      </p>
    </div>
  );
}
