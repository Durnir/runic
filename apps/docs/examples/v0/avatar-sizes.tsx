"use client";

import { Avatar, AvatarFallback } from "@durnir/runic";

export default function Example() {
  return (
    <div className="flex items-end gap-6">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="grid justify-items-center gap-2">
          <Avatar size={size} role="img" aria-label="Ingrid Dahl">
            <AvatarFallback>ID</AvatarFallback>
          </Avatar>
          <span className="font-runic-mono text-xs text-runic-secondary">{size}</span>
        </div>
      ))}
    </div>
  );
}
