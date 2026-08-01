"use client";

import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/providers/auth-provider";
import { LogOut } from "lucide-react";

// Kept intentionally small for phase 1 — notifications, billing, and team
// settings all land here later, but there's nothing real to configure yet
// beyond the account-level actions below.
export default function SettingsPage() {
  const { logout } = useAuth();

  return (
    <ProtectedShell title="Settings">
      <div className="mx-auto max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Manage your session on this device</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" onClick={logout}>
              <LogOut className="h-4 w-4" />
              Log out of LumoraX
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coming soon</CardTitle>
            <CardDescription>Not part of phase 1 — placeholders for what&apos;s next</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted">
            <p>· Notification preferences</p>
            <p>· Team & workspace member management</p>
            <p>· Billing and plan details</p>
            <p>· AI search & agent configuration</p>
          </CardContent>
        </Card>
      </div>
    </ProtectedShell>
  );
}
