"use client";

import { useStrokeGlide } from "@durnir/rushui";
import { useState } from "react";

const pages = [
  { href: "#departures", title: "Departures" },
  { href: "#arrivals", title: "Arrivals" },
  { href: "#disruptions", title: "Disruptions" },
];

const link = [
  // Each link is a flat tile.
  "relative flex min-h-9 items-center rounded-rush-button bg-rush-muted px-4 font-rush text-sm font-semibold text-rush-ink pointer-coarse:min-h-11",
  "not-aria-[current=page]:hover:bg-rush-hover aria-[current=page]:text-rush-on-lead",
  // Keyboard focus is an ink outline outside the tile, never the lead colour.
  "focus-visible:z-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rush-ink",
  // Forced colours drop the fills, so each tile gets an edge.
  "forced-colors:border",
].join(" ");

const fill = [
  // The fill grows from its centre. It sits above every tile, so none covers it on the way.
  "absolute inset-0 z-1 scale-0 rounded-[inherit] bg-rush-lead in-aria-[current=page]:scale-100",
  // An ink edge on the leading side marks the current page without relying on colour.
  "border-s-4 border-rush-ink",
  // Reduced motion makes it instant. While the fill travels, it skips its own growth.
  "motion-safe:transition-[scale] motion-safe:duration-150 motion-safe:ease-(--rush-ease) group-data-[rush-glide]:transition-none",
  "forced-colors:bg-[color:Highlight] forced-colors:forced-color-adjust-none",
].join(" ");

export default function Example() {
  // In an app, your router decides the current page.
  const [current, setCurrent] = useState(pages[0].href);
  const glide = useStrokeGlide("a", { mark: "[data-fill]" });
  return (
    <nav ref={glide} aria-label="Timetable" className="group isolate grid w-48 gap-(--rush-gap)">
      {pages.map((page) => (
        <a
          key={page.href}
          href={page.href}
          className={link}
          aria-current={page.href === current ? "page" : undefined}
          onClick={(event) => {
            event.preventDefault();
            setCurrent(page.href);
          }}
        >
          <span data-fill aria-hidden="true" className={fill} />
          <span className="relative z-2 forced-colors:in-aria-[current=page]:text-[color:HighlightText] forced-colors:forced-color-adjust-none">
            {page.title}
          </span>
        </a>
      ))}
    </nav>
  );
}
