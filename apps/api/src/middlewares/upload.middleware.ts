import multer from "multer";
import multerS3 from "multer-s3";
import { v4 as uuid } from "uuid";
import { s3Client } from "../config/s3";
import { env } from "../config/env";
import { ApiError } from "../utils/apiError";

const ALLOWED_MIME_TYPES: Record<string, true> = {
  "application/pdf": true,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": true, // .docx
  "text/plain": true,
};

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25MB feels generous for phase 1

export const upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: env.aws.bucket,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    key: (_req, file, cb) => {
      const ext = file.originalname.split(".").pop();
      cb(null, `documents/${uuid()}.${ext}`);
    },
  }),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES[file.mimetype]) {
      cb(ApiError.badRequest("Only PDF, DOCX, and TXT files are supported"));
      return;
    }
    cb(null, true);
  },
});
