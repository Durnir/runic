"use client";

import { Avatar, AvatarBadge, AvatarFallback } from "@durnir/rushui";

const staff = [
  { name: "Maja Lind", initials: "ML", shift: "Bar from 06:30", clockedIn: true },
  { name: "Jonas Okafor", initials: "JO", shift: "Kitchen from 07:00", clockedIn: true },
  { name: "Priya Nair", initials: "PN", shift: "Tables from 10:15", clockedIn: false },
];

export default function Example() {
  return (
    <ul aria-label="On shift today" className="grid w-full max-w-xs gap-(--rush-gap)">
      {staff.map(({ name, initials, shift, clockedIn }) => (
        <li key={name} className="flex gap-(--rush-gap)">
          {/* The name is in the text beside it, so the avatar is hidden from screen readers. */}
          <Avatar aria-hidden="true" className="size-12">
            <AvatarFallback>{initials}</AvatarFallback>
            {clockedIn && <AvatarBadge />}
          </Avatar>
          <div className="grid flex-1 content-center rounded-rush bg-rush-muted px-3 py-1">
            <span className="text-sm font-semibold">{name}</span>
            <span className="text-xs text-rush-secondary">
              {shift}, {clockedIn ? "clocked in" : "not clocked in"}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
