import { Router } from "express";
import * as documentController from "../controllers/document.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { validateParams } from "../middlewares/validate.middleware";
import { documentIdParamSchema } from "../validators/document.validator";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.use(requireAuth);

router.post("/upload", upload.single("file"), documentController.uploadDocument);
router.get("/", documentController.getDocuments);
router.get("/:id", validateParams(documentIdParamSchema), documentController.getDocumentById);
router.delete("/:id", validateParams(documentIdParamSchema), documentController.deleteDocument);

export default router;
