export interface UpdateProfileInput {
  name?: string;
  company?: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}
