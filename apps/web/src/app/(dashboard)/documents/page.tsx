"use client";

import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { DocumentsTable } from "@/components/documents/documents-table";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import Link from "next/link";

export default function DocumentsPage() {
  return (
    <ProtectedShell title="Documents">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted">All documents uploaded to your workspace.</p>
        <Button asChild>
          <Link href="/upload">
            <UploadCloud className="h-4 w-4" />
            Upload
          </Link>
        </Button>
      </div>
      <DocumentsTable />
    </ProtectedShell>
  );
}
