import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { prisma } from "../config/db";
import { s3Client } from "../config/s3";
import { env } from "../config/env";
import { ApiError } from "../utils/apiError";
import { FileType } from "@prisma/client";

const EXTENSION_TO_TYPE: Record<string, FileType> = {
  pdf: "PDF",
  docx: "DOCX",
  txt: "TXT",
};

function inferFileType(originalName: string): FileType {
  const ext = originalName.split(".").pop()?.toLowerCase() ?? "";
  return EXTENSION_TO_TYPE[ext] ?? "TXT";
}

interface SavedFile {
  key: string;
  location: string;
  size: number;
  originalname: string;
}

export async function saveDocumentMetadata(uploadedById: string, file: SavedFile) {
  return prisma.document.create({
    data: {
      filename: file.key.split("/").pop() ?? file.key,
      originalName: file.originalname,
      size: file.size,
      fileType: inferFileType(file.originalname),
      s3Key: file.key,
      s3Url: file.location,
      uploadedById,
    },
    include: { uploadedBy: { select: { id: true, name: true } } },
  });
}

export async function listDocuments(userId: string) {
  return prisma.document.findMany({
    where: { uploadedById: userId },
    orderBy: { uploadedAt: "desc" },
    include: { uploadedBy: { select: { id: true, name: true } } },
  });
}

export async function getDocumentById(id: string, userId: string) {
  const document = await prisma.document.findUnique({
    where: { id },
    include: { uploadedBy: { select: { id: true, name: true } } },
  });

  if (!document) throw ApiError.notFound("Document not found");
  if (document.uploadedById !== userId) throw ApiError.forbidden();

  return document;
}

export async function deleteDocument(id: string, userId: string) {
  const document = await getDocumentById(id, userId);

  await s3Client.send(
    new DeleteObjectCommand({ Bucket: env.aws.bucket, Key: document.s3Key })
  );

  await prisma.document.delete({ where: { id } });
}
