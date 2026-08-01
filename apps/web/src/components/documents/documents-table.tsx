"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDocuments, useDeleteDocument } from "@/lib/hooks/use-documents";
import { formatBytes, formatDate } from "@/lib/utils";
import { DocumentItem } from "@/lib/types";
import { MoreVertical, Eye, Trash2, FileText, UploadCloud } from "lucide-react";
import Link from "next/link";
import { DocumentDetailsModal } from "./document-details-modal";

export function DocumentsTable() {
  const { data: documents, isLoading } = useDocuments();
  const deleteDocument = useDeleteDocument();
  const [selected, setSelected] = useState<DocumentItem | null>(null);

  if (isLoading) {
    return <p className="text-sm text-muted">Loading documents...</p>;
  }

  if (!documents || documents.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 py-16 text-center">
        <FileText className="h-10 w-10 text-muted" />
        <div>
          <p className="font-medium text-foreground">No documents yet</p>
          <p className="text-sm text-muted">Upload your first file to see it here.</p>
        </div>
        <Button asChild>
          <Link href="/upload">
            <UploadCloud className="h-4 w-4" />
            Upload a document
          </Link>
        </Button>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File name</TableHead>
              <TableHead>Uploaded by</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">{doc.originalName}</TableCell>
                <TableCell className="text-muted">{doc.uploadedBy.name}</TableCell>
                <TableCell className="text-muted">{formatDate(doc.uploadedAt)}</TableCell>
                <TableCell className="text-muted">{formatBytes(doc.size)}</TableCell>
                <TableCell>
                  <Badge variant="neutral">{doc.fileType}</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger className="rounded-md p-1.5 hover:bg-slate-100">
                      <MoreVertical className="h-4 w-4 text-muted" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelected(doc)}>
                        <Eye className="h-4 w-4" /> View details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-error hover:bg-error/5"
                        onClick={() => deleteDocument.mutate(doc.id)}
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <DocumentDetailsModal document={selected} onClose={() => setSelected(null)} />
    </>
  );
}
