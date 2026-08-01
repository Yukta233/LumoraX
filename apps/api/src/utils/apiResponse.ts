import { Response } from "express";

// Keeping the response envelope boring and consistent across every route:
// { success, data?, message? } — makes the frontend's api layer trivial.
export function sendSuccess<T>(
  res: Response,
  data: T,
  message = "OK",
  statusCode = 200
) {
  return res.status(statusCode).json({ success: true, message, data });
}
