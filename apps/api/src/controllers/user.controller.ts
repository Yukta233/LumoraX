import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";
import * as userService from "../services/user.service";

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.updateProfile(req.user!.id, req.body);
  sendSuccess(res, user, "Profile updated");
});

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  await userService.changePassword(req.user!.id, req.body);
  sendSuccess(res, null, "Password updated");
});

export const uploadAvatar = asyncHandler(async (req: Request, res: Response) => {
  const file = req.file as Express.MulterS3.File | undefined;
  if (!file) throw ApiError.badRequest("No image provided");

  const user = await userService.updateAvatar(req.user!.id, file.location);
  sendSuccess(res, user, "Profile picture updated");
});
