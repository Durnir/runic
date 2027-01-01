"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@durnir/rushui";

// A small inline drawing keeps the example offline. In your app, pass the image’s URL.
const drawing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <rect width="40" height="40" fill="#1f3a31" />
  <path d="M20 9a11 11 0 0 1 0 22z" fill="#eef2f0" />
</svg>`;
const logo = `data:image/svg+xml,${encodeURIComponent(drawing)}`;

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" role="img" aria-label="Halfmoon Café">
        <AvatarImage src={logo} alt="" />
        <AvatarFallback delay={600}>HC</AvatarFallback>
      </Avatar>
      <Avatar size="lg" role="img" aria-label="Maja Lind">
        <AvatarFallback>ML</AvatarFallback>
      </Avatar>
    </div>
  );
}
