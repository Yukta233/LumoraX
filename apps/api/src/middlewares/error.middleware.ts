import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError";
import { env } from "../config/env";

// Last stop for anything thrown or passed to next(). Keeps error shape
// consistent and avoids leaking stack traces outside of dev.
export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.details ?? null,
    });
  }

  console.error(err);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
    errors: env.isProd ? null : err,
  });
}

export function notFoundMiddleware(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}
