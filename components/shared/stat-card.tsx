import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = "bg-gradient-to-br from-primary/15 to-accent/10 text-primary",
  prominent = false,
  className,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
  prominent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "panel relative overflow-hidden p-5 transition-colors",
        prominent && "panel-glow ring-1 ring-primary/20",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="micro-label">{label}</p>
          <div
            className={cn(
              "mt-2 font-bold tracking-tight",
              prominent ? "text-3xl text-gradient" : "text-2xl"
            )}
          >
            {value}
          </div>
          {sub ? <div className="mt-1 text-xs text-muted-foreground">{sub}</div> : null}
        </div>
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl",
            prominent ? "h-11 w-11 rounded-2xl" : "h-9 w-9",
            accent
          )}
        >
          <Icon className={cn("h-5 w-5", prominent && "h-6 w-6")} />
        </div>
      </div>
    </div>
  );
}
