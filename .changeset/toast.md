---
"@durnir/rushui": minor
---

Add `ToastProvider`, `useToast` and `createToastManager`, for short messages that confirm what just happened. A toast is a floating tile with an optional icon in a lead tile: `info`, `success`, `warning`, `error` or `loading`. It can hold an action, such as "Undo", and `promise` follows a task from loading to done. Toasts stack at any edge of the window, pause while someone points at them or focuses them, and close with a swipe or Escape. F6 moves focus to them and back.
