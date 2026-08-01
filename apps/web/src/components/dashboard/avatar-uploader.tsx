"use client";

import { useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth } from "@/lib/providers/auth-provider";
import { uploadAvatar } from "@/lib/api/user";
import { initials } from "@/lib/utils";
import { Camera } from "lucide-react";

export function AvatarUploader() {
  const { user, setUser } = useAuth();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  if (!user) return null;

  async function handleFile(file: File | null) {
    if (!file) return;
    setIsUploading(true);
    try {
      const updated = await uploadAvatar(file);
      setUser(updated);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile picture</CardTitle>
        <CardDescription>Shown on your dashboard and in your profile</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center gap-5">
        <Avatar className="h-16 w-16">
          <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
          <AvatarFallback className="text-lg">{initials(user.name)}</AvatarFallback>
        </Avatar>

        <div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => inputRef.current?.click()}
            disabled={isUploading}
          >
            <Camera className="h-4 w-4" />
            {isUploading ? "Uploading..." : "Change photo"}
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
          <p className="mt-2 text-xs text-muted">JPG or PNG, up to 5MB</p>
        </div>
      </CardContent>
    </Card>
  );
}
