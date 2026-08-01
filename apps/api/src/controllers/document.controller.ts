import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";
import * as documentService from "../services/document.service";

export const uploadDocument = asyncHandler(async (req: Request, res: Response) => {
  const file = req.file as Express.MulterS3.File | undefined;
  if (!file) throw ApiError.badRequest("No file provided");

  const document = await documentService.saveDocumentMetadata(req.user!.id, {
    key: file.key,
    location: file.location,
    size: file.size,
    originalname: file.originalname,
  });

  sendSuccess(res, document, "Document uploaded", 201);
});

export const getDocuments = asyncHandler(async (req: Request, res: Response) => {
  const documents = await documentService.listDocuments(req.user!.id);
  sendSuccess(res, documents);
});

export const getDocumentById = asyncHandler(async (req: Request, res: Response) => {
  const document = await documentService.getDocumentById(req.params.id, req.user!.id);
  sendSuccess(res, document);
});

export const deleteDocument = asyncHandler(async (req: Request, res: Response) => {
  await documentService.deleteDocument(req.params.id, req.user!.id);
  sendSuccess(res, null, "Document deleted");
});
