"use client";

import Link from "next/link";
import { Cloud, CloudOff, LogIn, LogOut, RefreshCw, Settings } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogoMark } from "@/components/brand/logo";
import { useSync } from "@/context/sync-provider";
import { cn, formatRelative } from "@/lib/utils";

const statusDot: Record<string, string> = {
  synced: "bg-success",
  syncing: "bg-primary animate-pulse",
  authenticating: "bg-primary animate-pulse",
  error: "bg-destructive",
  "signed-out": "bg-muted-foreground/60",
  unconfigured: "bg-muted-foreground/60",
};

export function ProfileMenu() {
  const { status, email, lastSyncedAt, signOut, syncNow } = useSync();
  const authenticated = Boolean(email);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="relative rounded-full outline-none ring-offset-2 ring-offset-background transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Open profile menu"
          title={email ?? "Profile"}
        >
          <LogoMark className="h-9 w-9" />
          <span
            className={cn(
              "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background",
              statusDot[status] ?? statusDot["signed-out"]
            )}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        {authenticated ? (
          <>
            <DropdownMenuLabel>
              <p className="truncate text-sm font-semibold">{email}</p>
              <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                <Cloud className="h-3 w-3" />
                {status === "synced"
                  ? "Synced"
                  : status === "syncing"
                    ? "Syncing…"
                    : status === "authenticating"
                      ? "Signing in…"
                      : status === "error"
                        ? "Sync error"
                        : "Not synced"}
                {lastSyncedAt ? ` · ${formatRelative(lastSyncedAt)}` : ""}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => syncNow().catch(() => {})}>
              <RefreshCw className="h-4 w-4" />
              Sync now
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => signOut()}>
              <LogOut className="h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuLabel>
              <p className="text-sm font-semibold">Not signed in</p>
              <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                <CloudOff className="h-3 w-3" />
                Sign in to sync progress
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <LogIn className="h-4 w-4" />
                Sign in / Create account
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
