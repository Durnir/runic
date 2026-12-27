"use client";

import type * as React from "react";
import { useCallback } from "react";

/** Library items that mark their on state with a stroke. */
export const STROKE_ITEMS =
  '[data-slot="toggle-group-item"], [data-slot="pagination-link"], [data-slot="dropdown-menu-segment-item"]';

const isOn = (element: Element) =>
  element.getAttribute("aria-pressed") === "true" ||
  element.getAttribute("aria-current") != null ||
  element.hasAttribute("data-checked");

/**
 * Where an item's stroke sits: bottom centre, or the leading edge when it is
 * vertical. Includes the stroke's current offset, so a stroke still in flight
 * is measured where it is drawn.
 */
function anchor(element: Element, vertical: boolean) {
  const box = element.getBoundingClientRect();
  const offset = getComputedStyle(element, "::after").translate;
  const [x = 0, y = 0] = (offset === "none" ? "" : offset).split(" ").map(Number.parseFloat);
  const rtl = getComputedStyle(element).direction === "rtl";
  return {
    x: (vertical ? (rtl ? box.right : box.left) : box.left + box.width / 2) + (x || 0),
    y: (vertical ? box.top + box.height / 2 : box.bottom) + (y || 0),
  };
}

type Handoff = { x: number; y: number; id: string; at: number };
/**
 * The last stroke of a group that was replaced, such as a page's navigation
 * after a route change, so the new group's stroke can travel from it.
 */
const handoffs = new Map<string, Handoff>();
const identify = (element: Element) =>
  element.getAttribute("href") ?? element.textContent?.trim() ?? "";
const vertical = (element: Element) => {
  const stroke = getComputedStyle(element, "::after");
  return Number.parseFloat(stroke.height) > Number.parseFloat(stroke.width);
};

/**
 * Lets the state stroke travel. When a person changes the one on item in a
 * group, the new item's stroke slides over from the old one, stretching a
 * little in flight, instead of one stroke retracting while the other grows.
 * Pointer and keyboard play the same glide. Groups that allow several on
 * items, changes made in code, and reduced motion keep the strokes in place.
 *
 * Returns a callback ref for the group element. `items` selects the marked
 * items inside it; their `::after` must draw the stroke. A group that is
 * replaced right after a person acts in it, such as navigation rendered by
 * each page, hands its stroke to the next group with the same `aria-label`.
 */
export function useStrokeGlide(items: string = STROKE_ITEMS) {
  return useCallback(
    (root: HTMLElement | null) => {
      if (!root || typeof MutationObserver === "undefined") return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      const key = `${root.getAttribute("aria-label") ?? ""}|${items}`;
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

      function fly(next: Element, start: { x: number; y: number }, upright: boolean) {
        if (typeof next.animate !== "function" || !root) return;
        if (flight) {
          flight.oncancel = null;
          flight.cancel();
        }
        const end = anchor(next, upright);
        flight = next.animate(
          [
            { translate: `${start.x - end.x}px ${start.y - end.y}px`, scale: "1" },
            { scale: upright ? "1 1.6" : "1.6 1", offset: 0.45 },
            { translate: "0 0", scale: "1" },
          ],
          { duration: 240, easing: "cubic-bezier(0.32, 0.72, 0, 1)", pseudoElement: "::after" },
        );
        const done = () => root.removeAttribute("data-runic-glide");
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
        root.setAttribute("data-runic-glide", "");
        fly(current, handoff, vertical(current));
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
        root.setAttribute("data-runic-glide", "");
        const upright = vertical(next);
        // An interrupted glide continues from where its stroke is drawn now.
        fly(next, anchor(previous, upright), upright);
      });
      observer.observe(root, {
        subtree: true,
        attributes: true,
        attributeFilter: ["aria-pressed", "aria-current", "data-checked"],
      });
      return () => {
        root.removeEventListener("pointerdown", act, true);
        root.removeEventListener("keydown", act, true);
        observer.disconnect();
        const [on] = last;
        if (on && last.length === 1 && on.isConnected && performance.now() - acted < 1500) {
          handoffs.set(key, {
            ...anchor(on, vertical(on)),
            id: identify(on),
            at: performance.now(),
          });
        }
        flight?.cancel();
      };
    },
    [items],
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
