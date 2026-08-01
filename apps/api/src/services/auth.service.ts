import { prisma } from "../config/db";
import { ApiError } from "../utils/apiError";
import { hashPassword, comparePassword } from "../utils/password";
import { createSession, revokeSession } from "./token.service";
import { RegisterInput, LoginInput, SafeUser } from "../interfaces/auth.interface";

function toSafeUser(user: {
  id: string;
  name: string;
  email: string;
  company: string | null;
  avatarUrl: string | null;
  createdAt: Date;
}): SafeUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
  };
}

export async function registerUser(
  input: RegisterInput,
  context: { userAgent?: string; ipAddress?: string }
) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw ApiError.conflict("An account with this email already exists");
  }

  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
      company: input.company,
    },
  });

  const tokens = await createSession({ userId: user.id, ...context });

  return { user: toSafeUser(user), tokens };
}

export async function loginUser(
  input: LoginInput,
  context: { userAgent?: string; ipAddress?: string }
) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  // Same error either way — don't tell an attacker whether the email exists.
  if (!user || !(await comparePassword(input.password, user.passwordHash))) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const tokens = await createSession({ userId: user.id, ...context });

  return { user: toSafeUser(user), tokens };
}

export async function logoutUser(refreshToken: string) {
  await revokeSession(refreshToken);
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw ApiError.notFound("User not found");
  return toSafeUser(user);
}
