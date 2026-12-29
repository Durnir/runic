"use client";

import { Avatar, AvatarBadge, AvatarFallback } from "@durnir/runic";

const passengers = [
  { name: "Ingrid Dahl", initials: "ID", seat: "12A", checkedIn: true },
  { name: "Mikael Berg", initials: "MB", seat: "12B", checkedIn: true },
  { name: "Sanna Lind", initials: "SL", seat: "12C", checkedIn: false },
];

export default function Example() {
  return (
    <ul aria-label="Passengers" className="grid w-full max-w-xs">
      {passengers.map(({ name, initials, seat, checkedIn }) => (
        <li
          key={name}
          className="flex items-center gap-3 border-b border-dashed border-runic-border py-2 last:border-0"
        >
          {/* The name is in the text beside it, so the avatar is hidden from screen readers. */}
          <Avatar aria-hidden="true">
            <AvatarFallback>{initials}</AvatarFallback>
            {checkedIn && <AvatarBadge />}
          </Avatar>
          <div className="grid">
            <span className="text-sm font-medium">{name}</span>
            <span className="text-xs text-runic-secondary">
              Seat {seat}, {checkedIn ? "checked in" : "not checked in"}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
