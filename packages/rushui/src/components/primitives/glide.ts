"use client";

import type * as React from "react";
import { useCallback } from "react";

/** Library items that mark their on state with a stroke. */
export const STROKE_ITEMS =
  '[data-slot="dropdown-menu-segment-item"], [data-slot="dropdown-menu-radio-item"]';
/** The lead fill inside a toggle or page link. */
export const TILE_MARK = '[data-slot="tile-mark"]';

const isOn = (element: Element) =>
  element.getAttribute("aria-pressed") === "true" ||
  element.getAttribute("aria-current") != null ||
  element.hasAttribute("data-checked");

/** The offset an animation currently gives a stroke or mark. */
function offset(element: Element, pseudo?: string) {
  const value = getComputedStyle(element, pseudo).translate;
  const [x = 0, y = 0] = (value === "none" ? "" : value).split(" ").map(Number.parseFloat);
  return { x: x || 0, y: y || 0 };
}

/**
 * Where an item's stroke sits: bottom centre, or the leading edge when it is
 * vertical. A mark, such as a radio's fill, sits at its own centre. A stroke or
 * mark still in flight is measured where it is drawn.
 */
function anchor(element: Element, vertical: boolean, mark?: string): Place {
  const dot = mark ? element.querySelector(mark) : null;
  if (dot) {
    // The box already includes a flight's offset. The size is read from layout,
    // because a mark that has just turned off is scaled to nothing.
    const box = dot.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = dot as HTMLElement;
    return { x: box.left + box.width / 2, y: box.top + box.height / 2, width, height };
  }
  const box = element.getBoundingClientRect();
  const moved = offset(element, "::after");
  const rtl = getComputedStyle(element).direction === "rtl";
  return {
    x: (vertical ? (rtl ? box.right : box.left) : box.left + box.width / 2) + moved.x,
    y: (vertical ? box.top + box.height / 2 : box.bottom) + moved.y,
  };
}

type Place = { x: number; y: number; width?: number; height?: number };
type Handoff = Place & { id: string; at: number };
/**
 * The last stroke of a group that was replaced, such as a page's navigation
 * after a route change, so the new group's stroke can travel from it.
 */
const handoffs = new Map<string, Handoff>();
const identify = (element: Element) =>
  element.getAttribute("href") ?? element.textContent?.trim() ?? "";

/**
 * Lets the state stroke travel. When a person changes the one on item in a
 * group, the new item's stroke slides over from the old one, stretching a
 * little in flight, instead of one stroke retracting while the other grows.
 * Pointer and keyboard play the same glide. Groups that allow several on
 * items, changes made in code, and reduced motion keep the strokes in place.
 *
 * Returns a callback ref for the group element. `items` selects the marked
 * items inside it; their `::after` must draw the stroke. Pass `mark` to move
 * an element inside each item instead, such as a radio's fill: it slides over
 * and takes the new item's size on the way. Pass `follow: "scroll"` for a
 * list that tracks the page, so scrolling also moves its stroke. A group that is
 * replaced right after a person acts in it, such as navigation rendered by
 * each page, hands its stroke to the next group with the same `aria-label`.
 */
export function useStrokeGlide(
  items: string = STROKE_ITEMS,
  { mark, follow }: { mark?: string; follow?: "scroll" } = {},
) {
  return useCallback(
    (root: HTMLElement | null) => {
      if (!root || typeof MutationObserver === "undefined") return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      const key = `${root.getAttribute("aria-label") ?? ""}|${items}|${mark ?? ""}`;
      const onItems = () => [...root.querySelectorAll(items)].filter(isOn);
      let last = onItems();
      let flight: Animation | undefined;
      // Only a person's action moves the stroke: a change made in code, such
      // as a restored setting on load, keeps the stroke in place.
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

      // Strokes keep their direction. A mark is a fill, so it has none.
      const upright = (item: Element) => {
        if (mark) return false;
        const stroke = getComputedStyle(item, "::after");
        return Number.parseFloat(stroke.height) > Number.parseFloat(stroke.width);
      };

      function fly(next: Element, start: Place, vertical: boolean) {
        const target = mark ? next.querySelector(mark) : next;
        if (!target || typeof target.animate !== "function" || !root) return;
        if (flight) {
          flight.oncancel = null;
          flight.cancel();
        }
        const end = anchor(next, vertical, mark);
        const dx = start.x - end.x;
        const dy = start.y - end.y;
        const from = `${dx}px ${dy}px`;
        const size =
          start.width && start.height && end.width && end.height
            ? `${start.width / end.width} ${start.height / end.height}`
            : "1";
        flight = target.animate(
          mark
            ? [
                { translate: from, scale: size },
                { translate: "0 0", scale: "1" },
              ]
            : [
                { translate: from, scale: "1" },
                { scale: vertical ? "1 1.6" : "1.6 1", offset: 0.45 },
                { translate: "0 0", scale: "1" },
              ],
          {
            duration: 240,
            easing: "cubic-bezier(0.32, 0.72, 0, 1)",
            ...(mark ? {} : { pseudoElement: "::after" }),
          },
        );
        const done = () => root.removeAttribute("data-rush-glide");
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
        root.setAttribute("data-rush-glide", "");
        fly(current, handoff, upright(current));
      }

      const observer = new MutationObserver(() => {
        const now = onItems();
        const [next] = now;
        const [previous] = last;
        last = now;
        if (now.length !== 1 || !next || !previous || next === previous || reduce?.matches) return;
        if (performance.now() - acted > 1500) return;
        // Turn off the strokes' own transitions before anything is measured,
        // so the old stroke vanishes and the new one appears at full length.
        root.setAttribute("data-rush-glide", "");
        const vertical = upright(next);
        // An interrupted glide continues from where its stroke is drawn now.
        fly(next, anchor(previous, vertical, mark), vertical);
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
        if (on && last.length === 1 && on.isConnected && performance.now() - acted < 1500) {
          handoffs.set(key, {
            ...anchor(on, upright(on), mark),
            id: identify(on),
            at: performance.now(),
          });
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
