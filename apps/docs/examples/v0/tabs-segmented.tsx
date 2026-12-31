"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@durnir/rushui";
import { IconClock, IconMap, IconTicket } from "@tabler/icons-react";

export default function Example() {
  return (
    <Tabs defaultValue="times" className="w-full max-w-sm gap-4">
      <TabsList aria-label="Ferry to Utö">
        <TabsTrigger value="times">
          <IconClock aria-hidden="true" />
          Times
        </TabsTrigger>
        <TabsTrigger value="map">
          <IconMap aria-hidden="true" />
          Map
        </TabsTrigger>
        <TabsTrigger value="fares">
          <IconTicket aria-hidden="true" />
          Fares
        </TabsTrigger>
      </TabsList>
      <TabsContent value="times">
        Leaves Årsta brygga at 09:15 and reaches Utö at 10:05.
      </TabsContent>
      <TabsContent value="map">
        Calls at two islands on the way out. The return is direct.
      </TabsContent>
      <TabsContent value="fares">
        One fare covers the whole crossing. Bicycles need a ticket.
      </TabsContent>
    </Tabs>
  );
}
