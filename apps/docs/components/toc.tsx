"use client";
import { useStrokeGlide } from "@durnir/rushui";
import { type ReactNode, useEffect, useState } from "react";
import { LINK_MARK } from "./page-link";

type Item = { url: string; title: ReactNode };
const idOf = (url: string) => decodeURIComponent(url.slice(1));

/**
 * "On this page" links. The section being read sits on a tile with an ink edge,
 * and the tile travels down the list as the page scrolls.
 */
export function Toc({ items }: { items: Item[] }) {
  const glide = useStrokeGlide("a", { mark: LINK_MARK, follow: "scroll" });
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(idOf(item.url)))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (headings.length === 0) return;
    // A section is current once its heading passes under the floating header.
    const pick = () => {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 120) current = heading;
      }
      setActive((end ? headings[headings.length - 1] : current)?.id);
    };
    const observer = new IntersectionObserver(pick, {
      rootMargin: "-100px 0px 0px 0px",
      threshold: [0, 1],
    });
    for (const heading of headings) observer.observe(heading);
    // The last sections may never reach the top, so the page end also counts.
    const sentinel = document.createElement("div");
    document.querySelector("article")?.append(sentinel);
    observer.observe(sentinel);
    pick();
    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, [items]);

  return (
    <aside ref={glide} className="toc" aria-label="On this page">
      <h2 className="micro">On this page</h2>
      {items.map((item) => (
        <a
          className="rush-control rush-tile"
          href={item.url}
          key={item.url}
          aria-current={active === idOf(item.url) ? "location" : undefined}
        >
          <span className="rush-tile-mark" aria-hidden="true" />
          <span className="rush-tile-label">{item.title}</span>
        </a>
      ))}
    </aside>
  );
}
