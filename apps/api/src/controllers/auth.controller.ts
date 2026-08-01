import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/apiError";
import * as authService from "../services/auth.service";
import { rotateSession } from "../services/token.service";
import { env } from "../config/env";

const REFRESH_COOKIE = "lumorax_refresh_token";

const refreshCookieOptions = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: "lax" as const,
  path: "/",
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { user, tokens } = await authService.registerUser(req.body, {
    userAgent: req.headers["user-agent"],
    ipAddress: req.ip,
  });

  res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
  sendSuccess(res, { user, accessToken: tokens.accessToken }, "Account created", 201);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { user, tokens } = await authService.loginUser(req.body, {
    userAgent: req.headers["user-agent"],
    ipAddress: req.ip,
  });

  res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
  sendSuccess(res, { user, accessToken: tokens.accessToken }, "Logged in");
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (!token) throw ApiError.unauthorized("No refresh token provided");

  const { accessToken, refreshToken } = await rotateSession(token);

  res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);
  sendSuccess(res, { accessToken }, "Token refreshed");
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (token) await authService.logoutUser(token);

  res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
  sendSuccess(res, null, "Logged out");
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.getCurrentUser(req.user!.id);
  sendSuccess(res, user);
});
