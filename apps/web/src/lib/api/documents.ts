import { api } from "../axios";
import { DocumentItem, ApiEnvelope } from "../types";

export async function fetchDocuments() {
  const res = await api.get<ApiEnvelope<DocumentItem[]>>("/documents");
  return res.data.data;
}

export async function fetchDocumentById(id: string) {
  const res = await api.get<ApiEnvelope<DocumentItem>>(`/documents/${id}`);
  return res.data.data;
}

export async function uploadDocument(file: File, onProgress?: (pct: number) => void) {
  const form = new FormData();
  form.append("file", file);

  const res = await api.post<ApiEnvelope<DocumentItem>>("/documents/upload", form, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    },
  });

  return res.data.data;
}

export async function deleteDocument(id: string) {
  await api.delete(`/documents/${id}`);
}
