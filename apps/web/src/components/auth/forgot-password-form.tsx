"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { forgotPasswordFormSchema, ForgotPasswordFormValues } from "@/lib/validators/auth";
import { CheckCircle2 } from "lucide-react";

// UI only for phase 1 — there's no /forgot-password endpoint on the API yet,
// so this just simulates the "check your email" state. Wiring it up is a
// small addition once the backend has an email provider to send through.
export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordFormSchema) });

  async function onSubmit(values: ForgotPasswordFormValues) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(values.email);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <p className="text-sm text-muted">
          If an account exists for <span className="font-medium text-foreground">{submitted}</span>, we&apos;ve
          sent a link to reset your password.
        </p>
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@company.com" className="mt-1.5" {...register("email")} />
        <FieldError message={errors.email?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending link..." : "Send reset link"}
      </Button>

      <p className="text-center text-sm text-muted">
        Remembered it after all?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
