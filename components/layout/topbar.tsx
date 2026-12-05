"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Bell, Flame, LogIn, Search } from "lucide-react";
import { useAcademy } from "@/context/academy-provider";
import { useSync } from "@/context/sync-provider";
import { ProfileMenu } from "@/components/sync/profile-menu";
import { LogoMark } from "@/components/brand/logo";

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { streak, levelInfo } = useAcademy();
  const { configured, email } = useSync();
  const router = useRouter();

  const openSearch = () => router.push("/search");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "?") return;
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      )
        return;
      e.preventDefault();
      openSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/50 bg-background/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button
        onClick={onMenuClick}
        className="lg:hidden"
        aria-label="Open menu"
        title="Open menu"
      >
        <LogoMark className="h-9 w-9" />
      </button>
      <button
        onClick={openSearch}
        className="flex h-10 flex-1 max-w-md items-center gap-2 rounded-xl border border-border/50 bg-secondary/40 px-3.5 text-sm text-muted-foreground transition-colors hover:bg-secondary sm:max-w-md"
      >
        <Search className="h-4 w-4" />
        <span className="truncate">Search lessons, topics…</span>
        <kbd className="ml-auto hidden rounded-md border border-border/50 bg-background px-1.5 py-0.5 text-[10px] sm:inline">
          ?
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2.5">
        {configured && !email ? (
          <Link
            href="/settings"
            className="hidden items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20 sm:flex"
            title="Sign in to sync your progress"
          >
            <LogIn className="h-3.5 w-3.5" />
            Sign in
          </Link>
        ) : null}
        <span
          className="hidden items-center gap-1.5 rounded-xl border border-accent/25 bg-gradient-to-r from-accent/15 to-primary/10 px-3 py-1.5 text-xs font-medium text-accent sm:flex"
          title="Study streak"
        >
          <Flame className="h-4 w-4" />
          {streak} {streak === 1 ? "day" : "days"} streak
        </span>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/50 bg-secondary/40 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Achievements"
          title="Achievements"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2">
          <ProfileMenu />
          <div className="hidden lg:block">
            <p className="text-sm font-semibold leading-tight">
              {levelInfo.title}
            </p>
            <p className="text-[11px] leading-tight text-muted-foreground">
              Level {levelInfo.level}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
