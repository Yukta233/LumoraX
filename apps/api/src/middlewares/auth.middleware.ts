import { NextFunction, Request, Response } from "express";
import { prisma } from "../config/db";
import { ApiError } from "../utils/apiError";
import { verifyAccessToken } from "../utils/jwt";
import { asyncHandler } from "../utils/asyncHandler";

// Protects a route: requires a valid access token in the Authorization
// header, attaches a trimmed-down user object to req.user.
export const requireAuth = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization;

    if (!header?.startsWith("Bearer ")) {
      throw ApiError.unauthorized("Missing or malformed access token");
    }

    const token = header.slice("Bearer ".length);

    let payload;
    try {
      payload = verifyAccessToken(token);
    } catch {
      throw ApiError.unauthorized("Access token expired or invalid");
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, email: true, name: true },
    });

    if (!user) {
      throw ApiError.unauthorized("User no longer exists");
    }

    req.user = user;
    next();
  }
);
