# @durnir/runic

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

- 9c5d3ef: Introduce 33 React primitives with Tailwind CSS v4 tokens, a Nordic palette, seven accent presets and independent ink or accent-filled actions.
  
  - Build forms with Button, Checkbox, Combobox, Input, Label, RadioGroup, Select, Slider, Switch, Textarea, Toggle and ToggleGroup.
  - Organise sections and navigate with Accordion, Breadcrumb, Collapsible, Pagination and Tabs.
  - Present content with Avatar, Badge, Card, Kbd, Notice, Progress, Separator, Skeleton, Spinner and Table.
  - Add overlays with AlertDialog, Dialog, DropdownMenu, Popover, Sheet and Tooltip.
  - Use cool birch-bark surfaces in light mode and polar-night surfaces in dark mode, with Fjord, Falu, Lichen, Ice, Plum, Latte and Graphite accents. Base destructive and error colours on Falu red, and pair every error with text or an icon.
  - Round surfaces and fields with `--runic-radius` and buttons and controls with `--runic-button-radius`. Choose a preset with `data-runic-corners`: `sharp` (the default), `rounded` or `pill`.
  - Mark state with a single stroke on flat surfaces. Pressed toggles and toggle group items, the current page, the selected segmented tab and checked menu segments show one short accent stroke, which moves to the leading edge in vertical lists and on selected Select and Combobox options. Draw Tabler icons with square ends and sharp joins, and set group labels in small mono capitals. Radios grow an accent dot from the centre, and checkboxes draw an angular etched check. Switches keep a neutral track when off.
  - Show keyboard focus with a 2px ink ring inside the control's edge and an accent field border, and keep solid outlines in high contrast and forced colours. Highlight active menu rows with a neutral background.
  - Draw checks, grow strokes and glide indicators. When a person moves the on state in a single-choice toggle group, pagination or menu segments, its stroke travels to the new item, a checked radio etches its ring with one accent stroke while its dot thins into a stroke and travels from the old radio, and `useStrokeGlide` gives the same glide to your own groups, including lists that follow the page as it scrolls. A selected `TableRow` adds the leading stroke, Progress draws one accent stroke along a hairline, and checked DropdownMenu items and selected Select and Combobox options carry the leading stroke instead of a check or dot. Spinner draws one stroke that lengthens and retracts as it turns. Skeleton waits with one faint stroke crossing its lower edge instead of pulsing. Animate Accordion and Collapsible panels, and grow Combobox, Select, DropdownMenu, Popover and Tooltip out of their triggers. A tooltip opened by focus, or moved to the next trigger, appears at once. Button fills ease between rest and hover. Pointer and keyboard activation play the same short animations, and reduced motion makes every change instant.
  - Set text in Familjen Grotesk and code and data in Commit Mono. The stylesheet includes both typefaces, and `--runic-font` and `--runic-mono` swap in your own.
