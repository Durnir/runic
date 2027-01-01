"use client";

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Avatar size="lg" role="img" aria-label="Maja Lind, clocked in">
        <AvatarFallback>ML</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <AvatarGroup>
        <Avatar role="img" aria-label="Jonas Okafor">
          <AvatarFallback className="bg-rush-primary text-rush-foreground">JO</AvatarFallback>
        </Avatar>
        <Avatar role="img" aria-label="Priya Nair">
          <AvatarFallback className="bg-rush-hover">PN</AvatarFallback>
        </Avatar>
        <Avatar role="img" aria-label="Theo Marsh">
          <AvatarFallback className="bg-rush-signal text-rush-background">TM</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
