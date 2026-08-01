"use client";

import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBytes, formatDate } from "@/lib/utils";
import { DocumentItem } from "@/lib/types";
import { Download, FileText } from "lucide-react";

export function DocumentDetailsModal({
  document,
  onClose,
}: {
  document: DocumentItem | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!document} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {document && (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
              <FileText className="h-6 w-6" />
            </div>
            <DialogTitle className="mt-4 text-lg">{document.originalName}</DialogTitle>
            <DialogDescription className="sr-only">Document details</DialogDescription>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Type</dt>
                <dd>
                  <Badge variant="neutral">{document.fileType}</Badge>
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Size</dt>
                <dd className="text-foreground">{formatBytes(document.size)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Uploaded by</dt>
                <dd className="text-foreground">{document.uploadedBy.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Uploaded on</dt>
                <dd className="text-foreground">{formatDate(document.uploadedAt)}</dd>
              </div>
            </dl>

            <Button className="mt-6 w-full" variant="secondary" asChild>
              <a href={document.s3Url} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Download original file
              </a>
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
