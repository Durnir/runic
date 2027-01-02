import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@durnir/rushui";
import { IconCheck, IconX } from "@tabler/icons-react";

/*
 * Specimens for the Design language page. They render real RushUI components
 * frozen in one state each, so hover and keyboard focus can sit beside the on
 * state. They are inert and hidden from assistive technology: each caption
 * says in words what the specimen shows.
 */

const states = [
  { label: "Rest" },
  { label: "Hover", frozen: "is-hover" },
  { label: "Keyboard focus", frozen: "is-focus" },
  { label: "On", on: true },
  { label: "On and focused", on: true, frozen: "is-focus" },
];

export function StateSpecimen() {
  return (
    <figure className="specimen">
      <div className="stage specimen-states" aria-hidden="true" inert>
        {states.map(({ label, on = false, frozen }) => (
          <div key={label} data-state-label={label}>
            <Toggle pressed={on} className={frozen}>
              Oat milk
            </Toggle>
            <ToggleGroup orientation="vertical" value={on ? ["oat"] : []}>
              <ToggleGroupItem value="oat" className={`justify-start ${frozen ?? ""}`}>
                Oat milk
              </ToggleGroupItem>
            </ToggleGroup>
            <span className="micro">{label}</span>
          </div>
        ))}
      </div>
      <figcaption>
        Hover strengthens the tile’s tint and keyboard focus draws an ink outline around it. Only
        the on state takes the lead colour and an ink edge: under the label in a row, and on the
        leading side in a column.
      </figcaption>
    </figure>
  );
}

/** One half of a do and don’t pair. Its stage is frozen, and the caption says what it shows. */
export function Side({
  kind,
  children,
  text,
}: {
  kind: "do" | "dont";
  children: React.ReactNode;
  text: string;
}) {
  return (
    <figure className="pair-side" data-kind={kind}>
      <div className="stage pair-stage" aria-hidden="true" inert>
        {children}
      </div>
      <figcaption>
        <strong>
          {kind === "do" ? <IconCheck aria-hidden="true" /> : <IconX aria-hidden="true" />}
          {kind === "do" ? "Do" : "Don’t"}
        </strong>
        {text}
      </figcaption>
    </figure>
  );
}

function Stations({ focus }: { focus: string }) {
  return (
    <ToggleGroup value={["kitchen"]}>
      <ToggleGroupItem value="bar">Bar</ToggleGroupItem>
      <ToggleGroupItem value="kitchen">Kitchen</ToggleGroupItem>
      <ToggleGroupItem value="tables" className={focus}>
        Tables
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export function FocusPair() {
  return (
    <div className="pair">
      <Side
        kind="dont"
        text="An outline in the lead colour. Beside the selected Kitchen tile, the focused Tables tile looks selected too."
      >
        <Stations focus="is-glow" />
      </Side>
      <Side
        kind="do"
        text="A 3px outline in ink. The lead colour still marks only the selected tile."
      >
        <Stations focus="is-focus" />
      </Side>
    </div>
  );
}

function Extras({ raised = false }: { raised?: boolean }) {
  return (
    <ToggleGroup multiple value={["shot"]} className={raised ? "is-raised" : undefined}>
      <ToggleGroupItem value="shot">Extra shot</ToggleGroupItem>
      <ToggleGroupItem value="syrup">Syrup</ToggleGroupItem>
      <ToggleGroupItem value="cream">Cream</ToggleGroupItem>
    </ToggleGroup>
  );
}

export function SelectedPair() {
  return (
    <div className="pair">
      <Side kind="dont" text="A gradient, a glow and a raised edge on the pressed tile.">
        <Extras raised />
      </Side>
      <Side kind="do" text="A flat fill in the lead colour, with an ink edge under the label.">
        <Extras />
      </Side>
    </div>
  );
}

const extras = [
  { label: "Extra shot", on: true },
  { label: "Syrup" },
  { label: "Cream", on: true },
];

/** A menu drawn open and in place, since a real one floats above the page. */
function ExtrasMenu({ bare = false }: { bare?: boolean }) {
  return (
    <div className="specimen-menu rush-menu rush-options">
      {extras.map(({ label, on }) => (
        <div
          key={label}
          data-slot="dropdown-menu-checkbox-item"
          data-checked={on ? "" : undefined}
          className="rush-option font-medium"
        >
          <span className="rush-option-body">{label}</span>
          <span className="rush-option-lead">
            <span data-slot="tile-mark" className="rush-tile-mark" />
            {on && !bare && <IconCheck stroke={3} strokeLinecap="butt" strokeLinejoin="miter" />}
          </span>
        </div>
      ))}
    </div>
  );
}

export function MenuPair() {
  return (
    <div className="pair">
      <Side
        kind="dont"
        text="A filled lead and nothing else. When the lead is pale, it is hard to tell which extras are on."
      >
        <ExtrasMenu bare />
      </Side>
      <Side kind="do" text="A check on every item that is on, drawn in its lead tile.">
        <ExtrasMenu />
      </Side>
    </div>
  );
}

const timings = [
  ["A button shrinks slightly on press", "90ms"],
  ["A button’s lead grows on hover", "220ms"],
  ["A tab’s fill, a switch’s block or a progress bar’s end slides", "220ms"],
  ["A fill travels to a new toggle, page, radio or menu choice", "240ms"],
  ["A fill grows from its centre", "150ms"],
  ["A check draws along its path", "200ms"],
  ["A menu or popover grows out of its trigger", "180ms"],
  ["A slider’s handle moves", "Instant"],
  ["Focus moves", "Instant"],
];

export function MotionTimings() {
  return (
    <Table density="compact" className="timings">
      <TableCaption>With reduced motion, every change is instant.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Change</TableHead>
          <TableHead scope="col">Duration</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {timings.map(([change, duration]) => (
          <TableRow key={change}>
            <TableCell>{change}</TableCell>
            <TableCell className="font-rush-mono tabular-nums">{duration}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const sizes = [
  ["Buttons, fields, tabs, toggles and one-line notices", "44px", "36px"],
  ["Fields with the label inside", "56px", "48px"],
  ["Items in a menu, select or combobox", "40px", "32px"],
  ["Table rows", "44px", "36px"],
  ["Checkboxes, radios and switches", "32px", "28px"],
  ["Progress bars and slider tracks", "10px", "8px"],
];

export function DensitySizes() {
  return (
    <Table density="compact" className="timings">
      <TableCaption>Heights with a mouse. Touch screens keep 44px targets.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Control</TableHead>
          <TableHead scope="col">Comfortable</TableHead>
          <TableHead scope="col">Compact</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sizes.map(([control, ...heights]) => (
          <TableRow key={control}>
            <TableCell>{control}</TableCell>
            {heights.map((height) => (
              <TableCell key={height} className="font-rush-mono tabular-nums">
                {height}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const shifts = [
  ["06:30", "Maja", "Bar"],
  ["07:00", "Jonas", "Kitchen"],
  ["10:15", "Priya", "Tables"],
];

export function TypeSpecimen() {
  return (
    <div className="type-specimen">
      <div>
        <p>
          Archivo
          <small>Prose, labels and headings</small>
        </p>
        <div>
          <p className="type-display">Open the café at seven</p>
          <p>Switch on the grinder, check the till and unlock the front door.</p>
        </div>
      </div>
      <div>
        <p>
          Commit Mono
          <small>Code and data, with tabular figures</small>
        </p>
        <dl className="type-data">
          {shifts.map(([time, name, place]) => (
            <div key={time}>
              <dt>{time}</dt>
              <dd>{name}</dd>
              <dd>{place}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
