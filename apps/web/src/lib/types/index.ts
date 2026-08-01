export interface User {
  id: string;
  name: string;
  email: string;
  company: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

export type FileType = "PDF" | "DOCX" | "TXT";

export interface DocumentItem {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  fileType: FileType;
  s3Url: string;
  uploadedAt: string;
  uploadedBy: {
    id: string;
    name: string;
  };
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}
