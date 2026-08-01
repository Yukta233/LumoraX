import { FileType } from "@prisma/client";

export interface DocumentMetadata {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  fileType: FileType;
  s3Url: string;
  uploadedAt: Date;
  uploadedBy: {
    id: string;
    name: string;
  };
}
