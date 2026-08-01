"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { profileFormSchema, ProfileFormValues } from "@/lib/validators/profile";
import { updateProfile } from "@/lib/api/user";
import { useAuth } from "@/lib/providers/auth-provider";
import { CheckCircle2 } from "lucide-react";

export function ProfileInfoForm() {
  const { user, setUser } = useAuth();
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { name: user?.name ?? "", company: user?.company ?? "" },
  });

  async function onSubmit(values: ProfileFormValues) {
    const updated = await updateProfile(values);
    setUser(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal information</CardTitle>
        <CardDescription>Update your name and company</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" className="mt-1.5" {...register("name")} />
            <FieldError message={errors.name?.message} />
          </div>

          <div>
            <Label htmlFor="company">Company</Label>
            <Input id="company" className="mt-1.5" {...register("company")} />
          </div>

          <div>
            <Label>Email</Label>
            <Input value={user?.email} disabled className="mt-1.5 bg-slate-50" />
            <p className="mt-1 text-xs text-muted">Email can&apos;t be changed yet</p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save changes"}
            </Button>
            {saved && (
              <span className="flex items-center gap-1 text-sm text-success">
                <CheckCircle2 className="h-4 w-4" /> Saved
              </span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
