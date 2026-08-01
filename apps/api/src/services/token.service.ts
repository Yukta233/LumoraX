import { prisma } from "../config/db";
import { hashToken } from "../utils/hashToken";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";
import { ApiError } from "../utils/apiError";

const REFRESH_TOKEN_TTL_DAYS = 30;

interface CreateSessionInput {
  userId: string;
  userAgent?: string;
  ipAddress?: string;
}

// A session row is created first (without a real token yet) so we can sign
// the refresh JWT with its own id, then go back and store the hash. Two
// round trips, but it means the token can carry a sessionId cleanly.
export async function createSession({ userId, userAgent, ipAddress }: CreateSessionInput) {
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000);

  const session = await prisma.session.create({
    data: {
      userId,
      userAgent,
      ipAddress,
      expiresAt,
      refreshTokenHash: "pending",
    },
  });

  const accessToken = signAccessToken({ userId });
  const refreshToken = signRefreshToken({ userId, sessionId: session.id });

  await prisma.session.update({
    where: { id: session.id },
    data: { refreshTokenHash: hashToken(refreshToken) },
  });

  return { accessToken, refreshToken };
}

export async function rotateSession(oldRefreshToken: string) {
  let payload;
  try {
    payload = verifyRefreshToken(oldRefreshToken);
  } catch {
    throw ApiError.unauthorized("Refresh token expired or invalid");
  }

  const session = await prisma.session.findUnique({ where: { id: payload.sessionId } });

  if (!session || session.expiresAt < new Date()) {
    throw ApiError.unauthorized("Session expired, please log in again");
  }

  if (session.refreshTokenHash !== hashToken(oldRefreshToken)) {
    // Token doesn't match what we have on file — possible reuse of a
    // stale/rotated token. Kill the session rather than silently continue.
    await prisma.session.delete({ where: { id: session.id } });
    throw ApiError.unauthorized("Refresh token is no longer valid");
  }

  const accessToken = signAccessToken({ userId: payload.userId });
  const refreshToken = signRefreshToken({ userId: payload.userId, sessionId: session.id });

  await prisma.session.update({
    where: { id: session.id },
    data: {
      refreshTokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000),
    },
  });

  return { accessToken, refreshToken, userId: payload.userId };
}

export async function revokeSession(refreshToken: string) {
  try {
    const payload = verifyRefreshToken(refreshToken);
    await prisma.session.deleteMany({ where: { id: payload.sessionId } });
  } catch {
    // token already invalid/expired — nothing to clean up, and logout
    // should never fail from the client's point of view
  }
}
