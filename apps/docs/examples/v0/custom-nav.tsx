"use client";

import { useStrokeGlide } from "@durnir/runic";
import { useState } from "react";

const pages = [
  { href: "#departures", title: "Departures" },
  { href: "#arrivals", title: "Arrivals" },
  { href: "#disruptions", title: "Disruptions" },
];

const link = [
  "relative flex min-h-9 items-center rounded-runic-md px-3 font-runic text-sm text-runic-secondary pointer-coarse:min-h-11",
  "not-aria-[current=page]:hover:bg-runic-hover hover:text-runic-ink",
  // The current page sits on a flat tint.
  "aria-[current=page]:bg-runic-inlay aria-[current=page]:text-runic-ink",
  // One 2px accent stroke on the leading edge marks it. Other pages carry no mark.
  "after:absolute after:inset-y-0 after:start-0 after:my-auto after:h-4 after:w-0.5 after:bg-runic-signal after:scale-y-0 aria-[current=page]:after:scale-y-100",
  // The stroke grows from its centre and retracts faster. Reduced motion makes it instant.
  "motion-safe:after:transition-[scale] motion-safe:after:duration-100 motion-safe:after:ease-(--runic-ease) motion-safe:aria-[current=page]:after:duration-160",
  // While the stroke travels to a new page, it skips its own grow and retract.
  "group-data-[runic-glide]:after:transition-none",
  // Keyboard focus is an ink ring inside the edge, never the accent.
  "focus-visible:outline-hidden focus-visible:shadow-[inset_0_0_0_2px_var(--runic-ink)]",
  // Forced colours replace the accent, so the stroke takes the system highlight.
  "forced-colors:after:bg-[color:Highlight] forced-colors:after:forced-color-adjust-none",
].join(" ");

export default function Example() {
  // In an app, your router decides the current page.
  const [current, setCurrent] = useState(pages[0].href);
  const glide = useStrokeGlide("a");
  return (
    <nav ref={glide} aria-label="Timetable" className="group grid w-48 gap-0.5">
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
          {page.title}
        </a>
      ))}
    </nav>
  );
}
