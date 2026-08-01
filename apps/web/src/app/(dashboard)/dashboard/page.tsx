"use client";

import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { RecentUploads } from "@/components/dashboard/recent-uploads";
import { StorageUsed } from "@/components/dashboard/storage-used";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { ProfileSummary } from "@/components/dashboard/profile-summary";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { useAuth } from "@/lib/providers/auth-provider";
import { useDocuments } from "@/lib/hooks/use-documents";
import { FileText, HardDrive, UploadCloud, Users } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: documents } = useDocuments();

  if (!user) return null;

  return (
    <ProtectedShell title="Dashboard">
      <div className="space-y-6">
        <WelcomeCard name={user.name} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total documents" value={String(documents?.length ?? 0)} icon={FileText} />
          <StatCard label="Uploads this week" value="3" icon={UploadCloud} trend={{ value: "+12% vs last week", positive: true }} />
          <StatCard label="Storage used" value="2.4 GB" icon={HardDrive} />
          <StatCard label="Team members" value="1" icon={Users} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <RecentUploads />
            <RecentActivity />
          </div>
          <div className="space-y-6">
            <ProfileSummary user={user} />
            <StorageUsed />
            <QuickActions />
          </div>
        </div>
      </div>
    </ProtectedShell>
  );
}
