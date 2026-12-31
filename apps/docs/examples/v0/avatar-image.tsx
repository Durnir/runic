"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@durnir/rushui";

// A small inline drawing keeps the example offline. In your app, pass the image’s URL.
const drawing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <rect width="40" height="40" fill="#245f86" />
  <rect y="27" width="40" height="13" fill="#163f5c" />
  <path d="M21 9v16h9z M19 13v12h-7z" fill="#eef0ec" />
  <path d="M10 26h21l-3 4H13z" fill="#22272a" />
</svg>`;
const harbour = `data:image/svg+xml,${encodeURIComponent(drawing)}`;

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" role="img" aria-label="Utö harbour office">
        <AvatarImage src={harbour} alt="" />
        <AvatarFallback delay={600}>UH</AvatarFallback>
      </Avatar>
      <Avatar size="lg" role="img" aria-label="Sanna Lind">
        <AvatarFallback>SL</AvatarFallback>
      </Avatar>
    </div>
  );
}
