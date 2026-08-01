import { api } from "../axios";
import { User, ApiEnvelope } from "../types";

export async function updateProfile(input: { name?: string; company?: string }) {
  const res = await api.patch<ApiEnvelope<User>>("/users/profile", input);
  return res.data.data;
}

export async function changePassword(input: { currentPassword: string; newPassword: string }) {
  await api.post("/users/change-password", input);
}

export async function uploadAvatar(file: File) {
  const form = new FormData();
  form.append("avatar", file);
  const res = await api.post<ApiEnvelope<User>>("/users/avatar", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data;
}
