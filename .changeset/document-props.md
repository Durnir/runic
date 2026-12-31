---
"@durnir/rushui": patch
---

Describe every RushUI prop in its type, including button, badge, notice, tabs and toggle variants, sizes, menu insets, sheet sides and close buttons, so editors show what each value is for.

A button kept focusable while disabled, as with `focusableWhenDisabled` for a pending action, now looks disabled and skips its hover and press styles. Combobox group labels use the same small mono capitals as Select group labels.

`PaginationPrevious` and `PaginationNext` take their name from their text, kept for screen readers on narrow screens, instead of an `aria-label` that isn't allowed once a link loses its `href`.
