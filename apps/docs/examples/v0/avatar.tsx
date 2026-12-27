"use client";

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@durnir/runic";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Avatar size="lg" role="img" aria-label="Astrid Lind, online">
        <AvatarFallback>AL</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <AvatarGroup>
        <Avatar role="img" aria-label="Erik Lund">
          <AvatarFallback className="bg-runic-primary text-runic-foreground">EL</AvatarFallback>
        </Avatar>
        <Avatar role="img" aria-label="Liv Holm">
          <AvatarFallback className="bg-runic-hover">LH</AvatarFallback>
        </Avatar>
        <Avatar role="img" aria-label="Sofia Berg">
          <AvatarFallback className="bg-runic-signal text-runic-background">SB</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
