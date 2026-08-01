"use client";

import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { UploadDropzone } from "@/components/documents/upload-dropzone";

export default function UploadPage() {
  return (
    <ProtectedShell title="Upload document">
      <div className="mx-auto max-w-xl">
        <p className="mb-6 text-sm text-muted">
          Add a new document to your workspace. It&apos;s stored securely and only visible to you.
        </p>
        <UploadDropzone />
      </div>
    </ProtectedShell>
  );
}
