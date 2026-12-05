"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { useAcademy } from "@/context/academy-provider";
import { CURRICULA } from "@/data";
import { trackHref } from "@/lib/routes";
import { Logo } from "@/components/brand/logo";

export function SidebarContent() {
  const pathname = usePathname();
  const { streak, xp, levelInfo } = useAcademy();

  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-6 pt-6">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 scrollbar-thin">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <div key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  active && "bg-gradient-to-r from-primary/20 to-accent/10 font-semibold text-primary"
                )}
              >
                {item.label}
              </Link>

              {item.href === "/curriculum" && pathname.startsWith("/curriculum") ? (
                <div className="mb-1 ml-3 mt-0.5 space-y-0.5 border-l border-border/40 pl-3">
                  {CURRICULA.map((track) => {
                    const href = trackHref(track.id);
                    const trackActive = pathname === href;
                    return (
                      <Link
                        key={track.id}
                        href={href}
                        className={cn(
                          "flex items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-colors",
                          trackActive
                            ? "bg-secondary font-semibold text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: track.color }}
                        />
                        {track.shortLabel}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}

        <div className="!mt-4 border-t border-border/40 pt-4">
          <Link
            href="/settings"
            className={cn(
              "flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
              pathname === "/settings" && "bg-gradient-to-r from-primary/20 to-accent/10 font-semibold text-primary"
            )}
          >
            Settings
          </Link>
        </div>
      </nav>

      <div className="p-3">
        <div className="panel p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold tracking-tight">Keep going</p>
            <span className="flex items-center gap-1 text-xs font-medium text-accent">
              <Flame className="h-3.5 w-3.5" />
              {streak}-day streak
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-xs font-bold text-primary-foreground">
              {levelInfo.level}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">
                Level {levelInfo.level} &middot; {levelInfo.title}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {xp.toLocaleString()} XP
              </p>
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
              style={{ width: `${Math.min(100, levelInfo.progress)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
