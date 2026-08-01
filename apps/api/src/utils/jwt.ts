import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

export interface AccessTokenPayload {
  userId: string;
}

// @types/jsonwebtoken types `expiresIn` as a template-literal union rather
// than plain `string`, which our env-var strings don't satisfy statically —
// cast at the boundary rather than losing type safety everywhere else.
const accessTokenOptions: SignOptions = {
  expiresIn: env.jwt.accessExpiresIn as SignOptions["expiresIn"],
};
const refreshTokenOptions: SignOptions = {
  expiresIn: env.jwt.refreshExpiresIn as SignOptions["expiresIn"],
};

export function signAccessToken(payload: AccessTokenPayload) {
  return jwt.sign(payload, env.jwt.accessSecret, accessTokenOptions);
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, env.jwt.accessSecret) as AccessTokenPayload;
}

export interface RefreshTokenPayload {
  userId: string;
  sessionId: string;
}

export function signRefreshToken(payload: RefreshTokenPayload) {
  return jwt.sign(payload, env.jwt.refreshSecret, refreshTokenOptions);
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  return jwt.verify(token, env.jwt.refreshSecret) as RefreshTokenPayload;
}
