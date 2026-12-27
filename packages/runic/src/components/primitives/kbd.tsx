import { cn } from "../../classes.js";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex min-h-5 min-w-5 items-center justify-center rounded-runic-sm border border-runic-border bg-runic-muted px-1.5 font-runic-mono text-xs font-medium text-runic-ink [&>svg]:size-3",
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
