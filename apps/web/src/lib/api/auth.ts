import { api, setAccessToken } from "../axios";
import { User, ApiEnvelope } from "../types";

interface AuthResponse {
  user: User;
  accessToken: string;
}

export async function loginRequest(email: string, password: string) {
  const res = await api.post<ApiEnvelope<AuthResponse>>("/auth/login", { email, password });
  setAccessToken(res.data.data.accessToken);
  return res.data.data.user;
}

export async function registerRequest(input: {
  name: string;
  email: string;
  password: string;
  company?: string;
}) {
  const res = await api.post<ApiEnvelope<AuthResponse>>("/auth/register", input);
  setAccessToken(res.data.data.accessToken);
  return res.data.data.user;
}

export async function logoutRequest() {
  await api.post("/auth/logout");
  setAccessToken(null);
}

export async function fetchCurrentUser() {
  const res = await api.get<ApiEnvelope<User>>("/auth/me");
  return res.data.data;
}

export async function refreshSession() {
  const res = await api.post<ApiEnvelope<{ accessToken: string }>>("/auth/refresh");
  setAccessToken(res.data.data.accessToken);
}
