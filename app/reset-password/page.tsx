"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { CloudOff, KeyRound, Loader2, Lock, MailCheck } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useSync } from "@/context/sync-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

// Password-recovery emails redirect back to this page carrying either
// implicit-flow tokens in the URL hash (#access_token=...&refresh_token=...&type=recovery)
// or a PKCE code (?code=...). Consume them explicitly and scrub them from the
// URL before rendering, so the form appears regardless of client-init timing
// and tokens never linger in the address bar or browser history.
//
// The bootstrap is memoized at module level: under React StrictMode the effect
// runs twice per mount; the second run finds no URL params and awaits the
// in-flight first run instead of racing it with its own getSession().
let bootstrapPromise: Promise<void> | null = null;

function bootstrapRecoverySession(client: SupabaseClient): Promise<void> {
  const hash = window.location.hash.replace(/^#/, "");
  const hashParams = new URLSearchParams(hash);
  const accessToken = hashParams.get("access_token");
  const refreshToken = hashParams.get("refresh_token");
  const code = new URLSearchParams(window.location.search).get("code");

  if (!accessToken && !code) {
    return bootstrapPromise ?? Promise.resolve();
  }

  bootstrapPromise = (async () => {
    if (accessToken && refreshToken) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      const { error } = await client.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
      if (error) throw error;
      return;
    }
    if (code) {
      window.history.replaceState(null, "", window.location.pathname);
      const { error } = await client.auth.exchangeCodeForSession(code);
      if (error) throw error;
    }
  })();
  return bootstrapPromise;
}

function ResetPasswordInner() {
  const { updatePassword } = useSync();
  const [checked, setChecked] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const client = supabase;
    if (!client) {
      setChecked(true);
      return;
    }
    let active = true;
    bootstrapRecoverySession(client)
      .catch(() => {})
      .then(() => client.auth.getSession())
      .then(({ data }) => {
        if (!active) return;
        setHasSession(Boolean(data.session));
        setChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await updatePassword(password);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update password.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 85% -10%, hsl(var(--primary) / 0.12), transparent 65%), radial-gradient(ellipse 45% 35% at 10% 110%, hsl(var(--accent) / 0.1), transparent 60%)",
        }}
      />
      <div className="relative w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl brand-gradient-hero shadow-xl shadow-primary/25">
            <Lock className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="mt-5 text-2xl font-bold tracking-tight">Set a new password</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a strong password for your Nexus account.
          </p>
        </div>

        {!checked ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : !isSupabaseConfigured ? (
          <div className="panel p-6 text-center">
            <CloudOff className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm font-medium">Cloud sync is not configured</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Password reset requires cloud sync. Add your Supabase keys to .env.local and restart the app.
            </p>
            <Button asChild className="mt-5 w-full">
              <Link href="/settings">Back to settings</Link>
            </Button>
          </div>
        ) : !hasSession ? (
          <div className="panel p-6 text-center">
            <KeyRound className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm font-medium">Link invalid or expired</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Request a new password reset link to continue.
            </p>
            <Button asChild className="mt-5 w-full">
              <Link href="/settings">Go to sign in</Link>
            </Button>
          </div>
        ) : done ? (
          <div className="panel p-6 text-center">
            <MailCheck className="mx-auto h-8 w-8 text-success" />
            <p className="mt-3 text-sm font-medium">Password updated</p>
            <p className="mt-1 text-sm text-muted-foreground">
              You can now sign in with your new password.
            </p>
            <Button asChild className="mt-5 w-full">
              <Link href="/settings">Sign in</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="rp-password">New password</Label>
              <Input
                id="rp-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                autoComplete="new-password"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rp-confirm">Confirm password</Label>
              <Input
                id="rp-confirm"
                type="password"
                required
                minLength={6}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Repeat your password"
                autoComplete="new-password"
              />
            </div>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Update password"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordInner />
    </Suspense>
  );
}
