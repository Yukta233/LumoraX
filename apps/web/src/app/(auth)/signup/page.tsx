import { AuthCard } from "@/components/auth/auth-card";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthCard title="Create your workspace" description="Get started with LumoraX in a couple of minutes">
      <SignupForm />
    </AuthCard>
  );
}
