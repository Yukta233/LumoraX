"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { changePasswordFormSchema, ChangePasswordFormValues } from "@/lib/validators/profile";
import { changePassword } from "@/lib/api/user";
import { CheckCircle2 } from "lucide-react";

export function ChangePasswordForm() {
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordFormSchema) });

  async function onSubmit(values: ChangePasswordFormValues) {
    setServerError(null);
    try {
      await changePassword({ currentPassword: values.currentPassword, newPassword: values.newPassword });
      setSaved(true);
      reset();
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      if (isAxiosError(err) && err.response?.data?.message) {
        setServerError(err.response.data.message);
      } else {
        setServerError("Something went wrong. Try again.");
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
        <CardDescription>Update the password used to log in</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="currentPassword">Current password</Label>
            <Input id="currentPassword" type="password" className="mt-1.5" {...register("currentPassword")} />
            <FieldError message={errors.currentPassword?.message} />
          </div>

          <div>
            <Label htmlFor="newPassword">New password</Label>
            <Input id="newPassword" type="password" className="mt-1.5" {...register("newPassword")} />
            <FieldError message={errors.newPassword?.message} />
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirm new password</Label>
            <Input id="confirmPassword" type="password" className="mt-1.5" {...register("confirmPassword")} />
            <FieldError message={errors.confirmPassword?.message} />
          </div>

          {serverError && <p className="rounded-md bg-error/10 px-3 py-2 text-sm text-error">{serverError}</p>}

          <div className="flex items-center gap-3 pt-1">
            <Button type="submit" variant="secondary" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update password"}
            </Button>
            {saved && (
              <span className="flex items-center gap-1 text-sm text-success">
                <CheckCircle2 className="h-4 w-4" /> Updated
              </span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
