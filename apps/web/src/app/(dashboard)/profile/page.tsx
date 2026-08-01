"use client";

import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { AvatarUploader } from "@/components/dashboard/avatar-uploader";
import { ProfileInfoForm } from "@/components/dashboard/profile-info-form";
import { ChangePasswordForm } from "@/components/dashboard/change-password-form";

export default function ProfilePage() {
  return (
    <ProtectedShell title="Profile">
      <div className="mx-auto max-w-2xl space-y-6">
        <AvatarUploader />
        <ProfileInfoForm />
        <ChangePasswordForm />
      </div>
    </ProtectedShell>
  );
}
