// Augment Express's Request so req.user is typed everywhere after the
// auth middleware runs, instead of `any`-ing it in every controller.
import { User } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: Pick<User, "id" | "email" | "name">;
    }
  }
}

export {};
