import { Router } from "express";
import * as userController from "../controllers/user.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { validateBody } from "../middlewares/validate.middleware";
import { updateProfileSchema, changePasswordSchema } from "../validators/user.validator";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.use(requireAuth);

router.patch("/profile", validateBody(updateProfileSchema), userController.updateProfile);
router.post("/change-password", validateBody(changePasswordSchema), userController.changePassword);
router.post("/avatar", upload.single("avatar"), userController.uploadAvatar);

export default router;
