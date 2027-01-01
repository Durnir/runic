---
"@durnir/rushui": minor
---

Give RushUI its own design, called Block. Controls are flat tiles with a 3px gap, and a lead tile shows the action, value or state. This covers buttons, inputs, textareas, selects, comboboxes, checkboxes, radios, switches and tabs.

Themes are now two colours, set with `data-rush-theme`: `pine` (the default), `pine-deep`, `pine-bright`, `ice`, `ice-pale` and `ice-clear`. For your own, set `--rush-theme-ink` and `--rush-theme-lead`. This replaces `data-rush-accent`, `data-rush-buttons`, `--rush-signal-light` and `--rush-signal-dark`.

Add `Field`, which puts a label inside the field and links its hint and error for screen readers, and `RadioGroupOption`, a full-width choice with a description and a detail such as a price.

`Button` takes a `lead` icon for its second tile. `primary` shows an arrow and `destructive` a cross unless you set another icon or `null`. Buttons and fields are taller: 48px for `md` buttons, and 36px for `sm`.

Text on the lead stays at 4.5:1 or better on any colour you choose.

The typeface is now Archivo, in place of Familjen Grotesk.

A combobox's button keeps its own name, "Show options", inside a `Field`. Tabs and the action of a `Notice` wrap when space is tight. Dialog footers lose their tinted band, and `Cancel` and `Close` buttons in them are `secondary`.
