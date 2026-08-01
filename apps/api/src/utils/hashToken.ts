import crypto from "crypto";

// Refresh tokens are hashed before hitting the DB (same idea as password
// hashing, just sha256 since we're not trying to slow down verification).
export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
