---
"@durnir/rushui": minor
---

Give RushUI its own design, called Block. Controls are flat tiles, and a lead tile shows the action, value or state. This covers buttons, inputs, textareas, selects, comboboxes, checkboxes, radios, switches, tabs, toggles, toggle groups, pagination, dropdown menus, accordions, collapsibles, keys, tables, sliders, progress bars, cards, notices, badges, and the components for rosters and schedules.

Themes are now two colours, set with `data-rush-theme`: `pine` (the default), `pine-deep`, `pine-bright`, `ice`, `ice-pale` and `ice-clear`. For your own, set `--rush-theme-ink` and `--rush-theme-lead`. This replaces `data-rush-accent`, `data-rush-buttons`, `--rush-signal-light` and `--rush-signal-dark`.

Add `Field`, which puts a label inside the field and links its hint and error for screen readers, and `RadioGroupOption`, a full-width choice with a description and a detail such as a price.

A `primary` `Button` is a solid tile in the lead colour. `--rush-primary` and `--rush-foreground` are now that colour and its text, in place of the ink. `Button` also takes a `lead` icon for a second tile. With one, a `primary` button turns pale and the icon sits on the lead colour. `destructive` has a cross unless you set another icon or `null`. The lead sits inside the button: a square, or a circle with pill corners. It grows to the button’s full height on hover. Buttons and fields are taller: 44px for `md` buttons, and 36px for `sm`.

Add two densities. Set `data-rush-density` to `comfortable` (the default) or `compact` on the root element, or on part of a page. Controls are 44px or 36px tall, and fields, lists, table rows, checkboxes, radios and switches step down with them. `Table`, `DropdownMenuContent`, `SelectContent` and `ComboboxContent` take `density` to set their own. `size="sm"` gives a single `Input`, `ComboboxInput`, `TabsList`, `Checkbox`, `RadioGroupItem` or `Switch` its compact size, and `Button` has an `icon-xs` size. On touch screens every target stays at least 44px.

Toggles now share their heights with buttons: 36px for `sm`, 44px for `default` and 52px for `lg`. They were 28px, 32px and 36px. A `ToggleGroup` leaves the 3px tile gap between its items unless you set `spacing`. Each row of a `Table` is a tile, in place of dashed rules and capital headings.

Each item of a `DropdownMenu`, `Select` or `Combobox` list is a tile, and a chosen option fills a lead tile with a check. A `Select` list grows to fit its longest option.

A `Slider` has a square ink handle with a 3px gap on each side, and no longer casts a shadow. `Progress` is two tiles: what is done, with an ink end, and what is left. `--rush-bar-height` sets how thick both are: 10px, or 8px when compact.

A `Card` is a flat tile in the new `--rush-card` colour, with no border. Fields, grey buttons and table rows inside it step up from that colour. Add `CardSection`, which splits a card into tiles in place of dividing lines. If you built on `Card` as a white panel, give it `bg-rush-background`.

A `Notice` is a flat tile with its icon in a small lead tile: grey for a tip, amber for a warning and red for an error. Its text is always in ink.

`Badge` takes a `lead`, an icon in a small tile. `success` shows a check, `warning` a triangle and `destructive` a cross unless you set another icon or `null`. If you already pass an icon as a child of one of these, move it to `lead`.

`SlotGrid`, `DayLedger`, `DateStrip`, `TallyStrip`, `Checklist` and `SegmentedMeter` are built from tiles, in place of hairlines, dashed rules and colour strokes. The `accent` of a `Slot` or a `TallyCell` fills a tile with its `media`. Leave an icon there without a colour, because it turns white or near-black to suit the accent. A selectable slot ends in a checkbox tile. Each child of a `DayGroup` becomes a tile with its own padding, so remove yours, or keep it to replace the default. Today’s date fills with the lead. A partial item in a `Checklist` has a dash on an amber tile. The open units of a `SegmentedMeter` are grey blocks.

An `Accordion` header is a label tile with a chevron in a lead tile, which fills while its section is open, and the content is a tile underneath. Headers are 44px tall, or 36px when compact. `CollapsibleTrigger` is now a small grey button with its own chevron: remove yours from its children, or pass `render` to use another control. A `Kbd` has no border. It takes its grey from the text around it, and `KbdGroup` sets keys 3px apart in place of a dot.

An `Avatar` is a flat tile that follows the corner preset: a square when sharp and a circle in a pill. `AvatarBadge` is a small tile in its corner. An `AvatarGroup` sets its avatars 3px apart and wraps them, in place of overlapping them, so a group is wider than before.

A `Spinner` is four blocks with a solid one that slides round them, in place of a ring. A darker block slides across a `Skeleton`, in place of the line on its lower edge. For an avatar’s placeholder, use `rounded-rush-button` in place of `rounded-full`.

`TabsList` with `variant="line"` marks the selected tab with an ink label and an ink bar under the whole label, in place of a short bar in the lead colour. In a vertical list the bar and the hairline are now on the leading side. Keyboard focus is the same outline as on other tabs.

A `Tooltip` has no arrow, and sits 6px from its trigger in place of 4px. `Dialog`, `AlertDialog`, `Popover` and `Sheet` have no outline, like menus. In forced colours each keeps an edge. In dark mode every panel is lighter than before, and so are the tiles in it: `--rush-popover` is a 12% step above the page, and `--rush-secondary` is lighter to match. Red labels on plain tiles have more ink in them, so they read at 4.5:1 while hovered.

In a `DropdownMenu`, checkbox items show a check and radio items a dot in the lead tile, in place of the leading stroke. A menu now grows to fit its longest item instead of matching the trigger. `DropdownMenuSegmentItem`s line up without extra classes, so remove the tray classes from their `DropdownMenuRadioGroup`.

Text on the lead stays at 4.5:1 or better on any colour you choose.

The typeface is now Archivo, in place of Familjen Grotesk.

A combobox's button keeps its own name, "Show options", inside a `Field`. Tabs and the action of a `Notice` wrap when space is tight. Dialog footers lose their tinted band, and `Cancel` and `Close` buttons in them are `secondary`.

`useStrokeGlide` is now `useTileGlide`, and its `mark` option is required: a selector for the fill inside each item. It no longer moves a stroke drawn with an item’s `::after`.
