"use client";

import type * as React from "react";
import { useCallback } from "react";

/** The lead fill inside a toggle, a page link or a menu choice. */
export const TILE_MARK = '[data-slot="tile-mark"]';

const isOn = (element: Element) =>
  element.getAttribute("aria-pressed") === "true" ||
  element.getAttribute("aria-current") != null ||
  element.hasAttribute("data-checked");

type Place = { x: number; y: number; width: number; height: number };

/** Test environments such as jsdom don't animate elements. */
const canFly = (fill: Element) => typeof fill.animate === "function";

/** Where a fill is drawn now, by its centre, and the size it has at rest. */
function measure(fill: HTMLElement): Place {
  // The box already includes a flight's offset. The size is read from layout,
  // because a fill that has just turned off is scaled to nothing.
  const box = fill.getBoundingClientRect();
  return {
    x: box.left + box.width / 2,
    y: box.top + box.height / 2,
    width: fill.offsetWidth,
    height: fill.offsetHeight,
  };
}

type Handoff = Place & { id: string; at: number };
/**
 * The last fill of a group that was replaced, such as a page's navigation
 * after a route change, so the new group's fill can travel from it.
 */
const handoffs = new Map<string, Handoff>();
const identify = (element: Element) =>
  element.getAttribute("href") ?? element.textContent?.trim() ?? "";

/**
 * Lets the lead fill travel. When a person changes the one on item in a group,
 * the new item's fill slides over from the old one and takes the new item's
 * size on the way, instead of one fill shrinking while the other grows.
 * Pointer and keyboard play the same glide. Groups that allow several on
 * items, changes made in code, and reduced motion keep the fills in place.
 *
 * Returns a callback ref for the group element. `items` selects the items
 * inside it, and `mark` selects the fill inside each item. Pass
 * `follow: "scroll"` for a list that tracks the page, so scrolling also moves
 * its fill. A group that is replaced right after a person acts in it, such as
 * navigation rendered by each page, hands its fill to the next group with the
 * same `aria-label`.
 */
export function useTileGlide(items: string, { mark, follow }: { mark: string; follow?: "scroll" }) {
  return useCallback(
    (root: HTMLElement | null) => {
      if (!root || typeof MutationObserver === "undefined") return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      const key = `${root.getAttribute("aria-label") ?? ""}|${items}|${mark}`;
      const onItems = () => [...root.querySelectorAll(items)].filter(isOn);
      const fillOf = (item: Element) => item.querySelector<HTMLElement>(mark);
      let last = onItems();
      let flight: Animation | undefined;
      // Only a person's action moves the fill: a change made in code, such as
      // a restored setting on load, keeps the fill in place.
      let acted = Number.NEGATIVE_INFINITY;
      const act = () => {
        acted = performance.now();
      };
      root.addEventListener("pointerdown", act, true);
      root.addEventListener("keydown", act, true);
      // A list that follows the page, such as "On this page" links, also moves
      // when the person scrolls.
      const scrolls = follow === "scroll" ? (["wheel", "touchmove", "keydown"] as const) : [];
      for (const type of scrolls) window.addEventListener(type, act, { passive: true });

      function fly(fill: HTMLElement, start: Place) {
        if (flight) {
          flight.oncancel = null;
          flight.cancel();
        }
        const end = measure(fill);
        // A fill measured while hidden has no size to scale from.
        const sized = start.width && start.height && end.width && end.height;
        flight = fill.animate(
          [
            {
              translate: `${start.x - end.x}px ${start.y - end.y}px`,
              scale: sized ? `${start.width / end.width} ${start.height / end.height}` : "1",
            },
            { translate: "0 0", scale: "1" },
          ],
          { duration: 240, easing: "cubic-bezier(0.32, 0.72, 0, 1)" },
        );
        const done = () => root?.removeAttribute("data-rush-glide");
        flight.onfinish = done;
        flight.oncancel = done;
      }

      const handoff = handoffs.get(key);
      handoffs.delete(key);
      const [current] = last;
      if (
        handoff &&
        current &&
        last.length === 1 &&
        performance.now() - handoff.at < 1000 &&
        identify(current) !== handoff.id &&
        !reduce?.matches
      ) {
        const fill = fillOf(current);
        if (fill && canFly(fill)) {
          root.setAttribute("data-rush-glide", "");
          fly(fill, handoff);
        }
      }

      const observer = new MutationObserver(() => {
        const now = onItems();
        const [next] = now;
        const [previous] = last;
        last = now;
        if (now.length !== 1 || !next || !previous || next === previous || reduce?.matches) return;
        if (performance.now() - acted > 1500) return;
        const from = fillOf(previous);
        const to = fillOf(next);
        if (!from || !to || !canFly(to)) return;
        // Turn off the fills' own transitions before anything is measured, so
        // the old fill vanishes and the new one appears at full size.
        root.setAttribute("data-rush-glide", "");
        // An interrupted glide continues from where its fill is drawn now.
        fly(to, measure(from));
      });
      observer.observe(root, {
        subtree: true,
        attributes: true,
        attributeFilter: ["aria-pressed", "aria-current", "data-checked"],
      });
      return () => {
        root.removeEventListener("pointerdown", act, true);
        root.removeEventListener("keydown", act, true);
        for (const type of scrolls) window.removeEventListener(type, act);
        observer.disconnect();
        const [on] = last;
        const fill = on && fillOf(on);
        if (fill && last.length === 1 && on.isConnected && performance.now() - acted < 1500) {
          handoffs.set(key, { ...measure(fill), id: identify(on), at: performance.now() });
        }
        flight?.cancel();
      };
    },
    [items, mark, follow],
  );
}

type AnyRef<T> = React.Ref<T> | undefined;

/** Combines a component's forwarded ref with the glide ref. */
export function useMergedRef<T>(
  forwarded: AnyRef<T>,
  glide: (node: T | null) => (() => void) | undefined,
) {
  return useCallback(
    (node: T | null) => {
      let release: (() => void) | undefined;
      if (typeof forwarded === "function") {
        const cleanup = forwarded(node);
        release = typeof cleanup === "function" ? cleanup : () => forwarded(null);
      } else if (forwarded) {
        forwarded.current = node;
        release = () => {
          forwarded.current = null;
        };
      }
      const stop = glide(node);
      return () => {
        release?.();
        stop?.();
      };
    },
    [forwarded, glide],
  );
}
