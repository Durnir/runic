# @durnir/runic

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
