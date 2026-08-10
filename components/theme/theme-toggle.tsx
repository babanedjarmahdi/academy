"use client";

import { Moon, Palette, Sun } from "lucide-react";
import { useTheme, type Variant } from "@/context/theme-provider";
import { cn } from "@/lib/utils";

const VARIANTS: { value: Variant; label: string; hint: string }[] = [
  { value: "minimal", label: "Minimal", hint: "Clean & flat" },
  { value: "modern", label: "Modern", hint: "Glossy & vibrant" },
];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, variant, setTheme, setVariant } = useTheme();
  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <p className="micro-label mb-2 flex items-center gap-1.5">
          <Palette className="h-3.5 w-3.5" />
          Theme style
        </p>
        <div className="flex gap-1 rounded-lg border border-border/40 bg-secondary/40 p-1">
          {VARIANTS.map((v) => (
            <button
              key={v.value}
              onClick={() => setVariant(v.value)}
              aria-pressed={variant === v.value}
              className={cn(
                "flex flex-1 flex-col items-center rounded-md px-3 py-2 text-sm transition-colors",
                variant === v.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="font-medium">{v.label}</span>
              <span
                className={cn(
                  "text-[10px]",
                  variant === v.value
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground/70"
                )}
              >
                {v.hint}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="micro-label mb-2">Mode</p>
        <div className="flex gap-1 rounded-lg border border-border/40 bg-secondary/40 p-1">
          {(["light", "dark"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              aria-pressed={theme === t}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors",
                theme === t
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
