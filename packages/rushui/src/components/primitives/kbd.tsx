import { cn } from "../../classes.js";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex min-h-5 min-w-5 items-center justify-center rounded-rush-sm border border-rush-border bg-rush-muted px-1.5 font-rush-mono text-xs font-medium text-rush-ink [&>svg]:size-3",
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
      className={cn("inline-flex items-center gap-2.5", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
