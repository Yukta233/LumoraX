"use client";

import { useCallback, useRef, useState } from "react";
import { UploadCloud, FileText, X, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn, formatBytes } from "@/lib/utils";
import { useUploadDocument } from "@/lib/hooks/use-documents";

const ACCEPTED_TYPES: Record<string, true> = {
  "application/pdf": true,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": true,
  "text/plain": true,
};

type UploadState = "idle" | "uploading" | "success" | "error";

export function UploadDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [state, setState] = useState<UploadState>("idle");
  const [error, setError] = useState<string | null>(null);

  const uploadMutation = useUploadDocument();

  const handleFile = useCallback((selected: File | null) => {
    if (!selected) return;

    if (!ACCEPTED_TYPES[selected.type]) {
      setError("Only PDF, DOCX, and TXT files are supported");
      return;
    }

    setError(null);
    setFile(selected);
    setState("idle");
    setProgress(0);
  }, []);

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0] ?? null);
  }

  async function startUpload() {
    if (!file) return;
    setState("uploading");
    setError(null);

    try {
      await uploadMutation.mutateAsync({ file, onProgress: setProgress });
      setState("success");
    } catch {
      setState("error");
      setError("Upload failed. Check your connection and try again.");
    }
  }

  function reset() {
    setFile(null);
    setProgress(0);
    setState("idle");
    setError(null);
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-16 text-center transition-colors",
          isDragging ? "border-primary bg-primary/5" : "border-border bg-white hover:border-primary/50"
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UploadCloud className="h-6 w-6" />
        </div>
        <div>
          <p className="font-medium text-foreground">Drag and drop a file, or click to browse</p>
          <p className="mt-1 text-sm text-muted">PDF, DOCX, or TXT — up to 25MB</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf,.docx,.txt"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-error/10 px-3 py-2 text-sm text-error">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {file && (
        <div className="rounded-lg border border-border bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <FileText className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted">{formatBytes(file.size)}</p>
              </div>
            </div>

            {state === "success" ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            ) : (
              <button onClick={reset} className="shrink-0 rounded-md p-1 text-muted hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {state === "uploading" && <Progress value={progress} className="mt-3" />}

          {state === "idle" && (
            <Button className="mt-4 w-full" onClick={startUpload}>
              Upload document
            </Button>
          )}

          {state === "success" && (
            <p className="mt-3 text-sm text-success">Uploaded successfully.</p>
          )}

          {state === "error" && (
            <Button className="mt-4 w-full" variant="secondary" onClick={startUpload}>
              Try again
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
