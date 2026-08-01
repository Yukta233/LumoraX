import { z } from "zod";

// Multer handles the actual file bytes — this just validates whatever
// comes through alongside it in the multipart form.
export const documentIdParamSchema = z.object({
  id: z.string().uuid("Invalid document id"),
});
