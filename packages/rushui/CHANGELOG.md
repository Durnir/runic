# @durnir/rushui

## 0.4.0

These notes cover everything since `@durnir/runic` 0.3.0. `@durnir/rushui` 0.3.0 already had all of it except the solid and pale main buttons.

### Minor Changes

- 0fb0f6a: Give RushUI its own design, called Block. Controls are flat tiles, and a lead tile shows the action, value or state. This covers buttons, inputs, textareas, selects, comboboxes, checkboxes, radios, switches, tabs, toggles, toggle groups, pagination, dropdown menus, accordions, collapsibles, keys, tables, sliders, progress bars, cards, notices, badges, and the components for rosters and schedules.
  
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
- bcbc337: Rename the library to RushUI. Install it as `@durnir/rushui`. Every token, utility, class and data attribute now starts with `rush`, such as `--rush-ink`, `bg-rush-surface` and `data-rush-corners`.
- 940cd25: Add `ToastProvider`, `useToast` and `createToastManager`, for short messages that confirm what just happened. A toast is a floating tile with an optional icon in a lead tile: `info`, `success`, `warning`, `error` or `loading`. It can hold an action, such as "Undo", and `promise` follows a task from loading to done. Toasts stack at any edge of the window, pause while someone points at them or focuses them, and close with a swipe or Escape. F6 moves focus to them and back.

### Patch Changes

- a45ae0e: Describe every RushUI prop in its type, including button, badge, notice, tabs and toggle variants, sizes, menu insets, sheet sides and close buttons, so editors show what each value is for.
  
  A button kept focusable while disabled, as with `focusableWhenDisabled` for a pending action, now looks disabled and skips its hover and press styles.
  
  `PaginationPrevious` and `PaginationNext` take their name from their text, kept for screen readers on narrow screens, instead of an `aria-label` that isn't allowed once a link loses its `href`.

## 0.3.0

### Minor Changes

- Fill gaps found while adopting the roster and schedule components. Every change is additive, and the components still render as server components.

  - `Slot` takes `titleClassName` and `subtitleClassName`, merged onto its `slot-title` and `slot-subtitle` parts, so a title can take a class colour without a descendant selector. An unseen comma now separates the title and subtitle, so a slot reads "Bram Holt, Protection Warrior" in its text and accessible name, and a selectable slot's checkbox takes that name. The comma sits at the end of the `slot-title` part, so browsers read no space before it, and stays transparent in forced colours.
  - `Checklist` takes `columns` (1, 2 or 3). It queries its own width, sets groups side by side while each keeps about 15rem and stacks them when it cannot, with three columns stepping down through two. The legend and a new `footer` span every column. `legendClassName` styles the legend. Without `columns` the layout is unchanged.
  - `TallyCell` takes `emptyLabel`, shown in place of the counts while the cell is empty, such as "Nobody signed up". Children still render as before.
  - `DateStrip` takes `caption` and `captionEnd`: a note under the strip in small muted text, with a second note at the end of the same line that wraps under the first on a narrow strip. The caption describes the list of days. The strip's top and leading hairlines now sit on the list of days rather than its root, so the caption sits outside them.

## 0.2.0

### Minor Changes

- Add roster and schedule components. None needs client JavaScript, so all of them render as server components.
  
  - `SlotGrid`, `SlotGroup`, `Slot` and `OpenSlot` show a fixed roster as columns of slots, in groups of any size. The grid queries its own width and wraps whole groups into full rows, such as 8, 4, 2 or 1 columns. A slot has an accent edge, media, a title that truncates with a native tooltip, a subtitle and a trailing glyph, in default or compact density. Set `selectable` with a `name` and `value` to make the whole slot the label of a real checkbox that submits with a plain form; a selected slot gets a flat tint and the short accent stroke. `OpenSlot` draws a dashed, hatched outline.
  - `SegmentedMeter` fills a hairline against a total with coloured segments, one cell per unit, and switches to proportional runs once cells would be thinner than 3px. It is one image with a generated, overridable label such as "10 of 20: 2 tanks, 3 healers", shows an optional count and has a hollow disabled state for cancelled records.
  - `Checklist`, `ChecklistGroup` and `ChecklistItem` list done, partial and missing items with the angular check, a dashed box or a red cross with a struck-through label, a trailing detail, group summaries, an optional legend and hidden text for each state.
  - `DateStrip` shows a run of days, 14 by default, from a start date, with your content and an optional link for each day. Today carries the accent stroke and `aria-current="date"`, and empty days stay quiet. Weekday and month names come from `Intl` in the given locale and time zone, and the strip drops to seven days per row in a narrow container. `getDateStripDays` returns the same calendar days.
  - `DayLedger` and `DayGroup` set a date rail beside each day's rows, which becomes a heading line in a narrow container.
  - `TallyStrip` and `TallyCell` compare counts across equal cells with an accent cap, media, a title and stacked counts. Cells with nothing to count are drawn empty, and the strip wraps in a narrow container.

## 0.1.0

### Minor Changes

- 9c5d3ef: Introduce 33 React primitives with Tailwind CSS v4 tokens, seven accent presets and independent ink or accent-filled actions.
  
  - Build forms with Button, Checkbox, Combobox, Input, Label, RadioGroup, Select, Slider, Switch, Textarea, Toggle and ToggleGroup.
  - Organise sections and navigate with Accordion, Breadcrumb, Collapsible, Pagination and Tabs.
  - Present content with Avatar, Badge, Card, Kbd, Notice, Progress, Separator, Skeleton, Spinner and Table.
  - Add overlays with AlertDialog, Dialog, DropdownMenu, Popover, Sheet and Tooltip.
  - Use cool pale grey-green surfaces in light mode and blue-black surfaces in dark mode, with Blue, Brick, Moss, Teal, Plum, Latte and Graphite accents. Base destructive and error colours on brick red, and pair every error with text or an icon.
  - Round surfaces and fields with `--rush-radius` and buttons and controls with `--rush-button-radius`. Choose a preset with `data-rush-corners`: `sharp` (the default), `rounded` or `pill`.
  - Mark state with a single stroke on flat surfaces. Pressed toggles and toggle group items, the current page, the selected segmented tab and checked menu segments show one short accent stroke, which moves to the leading edge in vertical lists and on selected Select and Combobox options. Draw Tabler icons with square ends and sharp joins, and set group labels in small mono capitals. Radios grow an accent dot from the centre, and checkboxes draw an angular etched check. Switches keep a neutral track when off.
  - Show keyboard focus with a 2px ink ring inside the control's edge and an accent field border, and keep solid outlines in high contrast and forced colours. Highlight active menu rows with a neutral background.
  - Draw checks, grow strokes and glide indicators. When a person moves the on state in a single-choice toggle group, pagination or menu segments, its stroke travels to the new item, a checked radio etches its ring with one accent stroke while its dot thins into a stroke and travels from the old radio, and `useStrokeGlide` gives the same glide to your own groups, including lists that follow the page as it scrolls. A selected `TableRow` adds the leading stroke, Progress draws one accent stroke along a hairline, and checked DropdownMenu items and selected Select and Combobox options carry the leading stroke instead of a check or dot. Spinner draws one stroke that lengthens and retracts as it turns. Skeleton waits with one faint stroke crossing its lower edge instead of pulsing. Animate Accordion and Collapsible panels, and grow Combobox, Select, DropdownMenu, Popover and Tooltip out of their triggers. A tooltip opened by focus, or moved to the next trigger, appears at once. Button fills ease between rest and hover. Pointer and keyboard activation play the same short animations, and reduced motion makes every change instant.
  - Set text in Familjen Grotesk and code and data in Commit Mono. The stylesheet includes both typefaces, and `--rush-font` and `--rush-mono` swap in your own.
