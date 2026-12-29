"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/runic";
import { useId } from "react";

export default function Example() {
  const reason = useId();
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Tabs defaultValue="seats" className="gap-4">
        <TabsList variant="line" aria-label="Night train to Trondheim">
          <TabsTrigger value="seats">Seats</TabsTrigger>
          <TabsTrigger value="cabins" disabled aria-describedby={reason}>
            Cabins
          </TabsTrigger>
          <TabsTrigger value="meals">Meals</TabsTrigger>
        </TabsList>
        <TabsContent value="seats">Reclining seats with a blanket and an eye mask.</TabsContent>
        <TabsContent value="cabins">Sleeper cabins for one or two, with bedding.</TabsContent>
        <TabsContent value="meals">Order breakfast to your seat before 22:00.</TabsContent>
      </Tabs>
      <p id={reason} className="text-sm text-runic-secondary">
        Cabins are sold out on this departure.
      </p>
    </div>
  );
}
