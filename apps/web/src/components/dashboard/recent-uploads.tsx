"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDocuments } from "@/lib/hooks/use-documents";
import { formatBytes, formatDate } from "@/lib/utils";
import { FileText } from "lucide-react";

export function RecentUploads() {
  const { data: documents, isLoading } = useDocuments();
  const recent = documents?.slice(0, 5) ?? [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent uploads</CardTitle>
        <Link href="/documents" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </CardHeader>
      <CardContent>
        {isLoading && <p className="text-sm text-muted">Loading...</p>}

        {!isLoading && recent.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <FileText className="h-8 w-8 text-muted" />
            <p className="text-sm text-muted">No documents uploaded yet</p>
            <Link href="/upload" className="text-sm text-primary hover:underline">
              Upload your first document
            </Link>
          </div>
        )}

        <div className="divide-y divide-border">
          {recent.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{doc.originalName}</p>
                  <p className="text-xs text-muted">{formatDate(doc.uploadedAt)} · {formatBytes(doc.size)}</p>
                </div>
              </div>
              <Badge variant="neutral">{doc.fileType}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
