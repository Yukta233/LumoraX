import { NextFunction, Request, Response } from "express";

// Wraps async route handlers so a rejected promise lands in Express's error
// middleware instead of crashing the process or hanging the request.
type AsyncFn = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

export function asyncHandler(fn: AsyncFn) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
