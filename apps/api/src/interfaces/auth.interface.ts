export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  company?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  company: string | null;
  avatarUrl: string | null;
  createdAt: Date;
}
