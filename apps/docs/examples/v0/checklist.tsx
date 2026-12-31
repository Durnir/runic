import { Checklist, ChecklistGroup, ChecklistItem } from "@durnir/rushui";

export default function Example() {
  return (
    <Checklist
      className="w-full max-w-sm"
      legend={{
        done: "On the roster, with how many",
        partial: "Only from waiting",
        missing: "Missing",
      }}
    >
      <ChecklistGroup title="Buffs" summary="4/6">
        <ChecklistItem state="done" detail="2">
          Fortitude
        </ChecklistItem>
        <ChecklistItem state="done" detail="1">
          Arcane Intellect
        </ChecklistItem>
        <ChecklistItem state="done" detail="3">
          Battle Shout
        </ChecklistItem>
        <ChecklistItem state="done" detail="1">
          Blessings
        </ChecklistItem>
        <ChecklistItem state="missing" detail="Ranger (Marksman)">
          Trueshot Aura
        </ChecklistItem>
        <ChecklistItem state="partial" detail="waiting">
          Crit Aura
        </ChecklistItem>
      </ChecklistGroup>
      <ChecklistGroup title="Utility" summary="2/3">
        <ChecklistItem state="done" detail="1">
          Battle resurrection
        </ChecklistItem>
        <ChecklistItem state="partial" detail="waiting">
          Curse removal
        </ChecklistItem>
        <ChecklistItem state="done" detail="4">
          Poison cure
        </ChecklistItem>
      </ChecklistGroup>
    </Checklist>
  );
}
