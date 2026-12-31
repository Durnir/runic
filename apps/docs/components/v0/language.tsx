import {
  Card,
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
      <Card className="specimen-states" aria-hidden="true" inert>
        {states.map(({ label, on = false, frozen }) => (
          <div key={label} data-state-label={label}>
            <Toggle pressed={on} className={frozen}>
              Ferry
            </Toggle>
            <ToggleGroup orientation="vertical" value={on ? ["ferry"] : []}>
              <ToggleGroupItem value="ferry" className={`justify-start px-3 ${frozen ?? ""}`}>
                Ferry
              </ToggleGroupItem>
            </ToggleGroup>
            <span className="micro">{label}</span>
          </div>
        ))}
      </Card>
      <figcaption>
        Hover adds a flat tint and keyboard focus adds an ink ring. Only the on state draws the
        accent stroke: under the label in a row of controls, and on the leading edge in a vertical
        list.
      </figcaption>
    </figure>
  );
}

function Side({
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
      <Card className="pair-stage" aria-hidden="true" inert>
        {children}
      </Card>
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

function Transport({ focus }: { focus: string }) {
  return (
    <ToggleGroup variant="outline" value={["ferry"]}>
      <ToggleGroupItem value="train">Train</ToggleGroupItem>
      <ToggleGroupItem value="ferry">Ferry</ToggleGroupItem>
      <ToggleGroupItem value="bus" className={focus}>
        Bus
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export function FocusPair() {
  return (
    <div className="pair">
      <Side
        kind="dont"
        text="An accent ring outside the edge. Beside the selected Ferry, the focused Bus looks selected too."
      >
        <Transport focus="is-glow" />
      </Side>
      <Side
        kind="do"
        text="A 2px ink ring inside the edge. The accent stroke still marks only the selected item."
      >
        <Transport focus="is-focus" />
      </Side>
    </div>
  );
}

function Extras({ raised = false }: { raised?: boolean }) {
  return (
    <ToggleGroup
      multiple
      variant="outline"
      value={["bicycle"]}
      className={raised ? "is-raised" : undefined}
    >
      <ToggleGroupItem value="bicycle">Bicycle</ToggleGroupItem>
      <ToggleGroupItem value="pram">Pram</ToggleGroupItem>
      <ToggleGroupItem value="pet">Pet</ToggleGroupItem>
    </ToggleGroup>
  );
}

export function SelectedPair() {
  return (
    <div className="pair">
      <Side kind="dont" text="A gradient, a glow and a raised edge on the pressed item.">
        <Extras raised />
      </Side>
      <Side kind="do" text="A flat tint with one short accent stroke under the label.">
        <Extras />
      </Side>
    </div>
  );
}

const seats = [
  { label: "Window seat", on: true },
  { label: "Quiet carriage", on: true },
  { label: "Near the exit", on: false },
];

export function MenuPair() {
  return (
    <div className="pair">
      <Side kind="dont" text="A check beside each chosen item, a mark used nowhere else in RushUI.">
        <div className="specimen-menu">
          {seats.map(({ label, on }) => (
            <div key={label} className="specimen-menu-item">
              <span className="specimen-menu-check">{on && <IconCheck aria-hidden="true" />}</span>
              {label}
            </div>
          ))}
        </div>
      </Side>
      <Side
        kind="do"
        text="The leading accent stroke, the same mark as a selected option, a selected row and the current page."
      >
        <div className="specimen-menu">
          {seats.map(({ label, on }) => (
            <div
              key={label}
              data-slot="dropdown-menu-checkbox-item"
              data-checked={on ? "" : undefined}
              className="specimen-menu-item rush-row"
            >
              {label}
            </div>
          ))}
        </div>
      </Side>
    </div>
  );
}

const timings = [
  ["A stroke grows from its centre", "160ms"],
  ["A stroke retracts", "100ms"],
  ["A stroke travels to a new item", "240ms"],
  ["A check draws along its path", "180ms"],
  ["A radio dot grows from its centre", "150ms"],
  ["A menu or popover grows out of its trigger", "180ms"],
  ["A button compresses while pressed", "90ms"],
  ["Focus moves", "Instant"],
];

export function MotionTimings() {
  return (
    <Table className="timings">
      <TableCaption>With reduced motion, every change is instant.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Change</TableHead>
          <TableHead>Duration</TableHead>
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

const departures = [
  ["08:40", "Vaxholm", "Pier 3"],
  ["11:15", "Sandhamn", "Pier 1"],
  ["14:05", "Utö", "Pier 2"],
];

export function TypeSpecimen() {
  return (
    <Card className="type-specimen">
      <div>
        <p>
          Familjen Grotesk
          <small>Prose and interface text</small>
        </p>
        <div>
          <p className="type-display">Book the morning crossing</p>
          <p>Pick a departure, add a bicycle and book your seats.</p>
        </div>
      </div>
      <div>
        <p>
          Commit Mono
          <small>Code and data, with tabular figures</small>
        </p>
        <dl className="type-data">
          {departures.map(([time, harbour, pier]) => (
            <div key={time}>
              <dt>{time}</dt>
              <dd>{harbour}</dd>
              <dd>{pier}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <p>
          Labels
          <small>Small, spaced Commit Mono capitals</small>
        </p>
        <p className="micro">Rosters and schedules</p>
      </div>
    </Card>
  );
}
