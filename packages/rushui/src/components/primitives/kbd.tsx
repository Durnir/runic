import { cn } from "../../classes.js";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "rush-kbd inline-flex min-h-5 min-w-5 items-center justify-center px-1.5 align-middle font-rush-mono text-xs font-medium [&>svg]:size-3.5",
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-(--rush-gap) align-middle", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
