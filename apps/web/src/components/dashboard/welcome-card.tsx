import { Card, CardContent } from "@/components/ui/card";

export function WelcomeCard({ name }: { name: string }) {
  const firstName = name.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <Card className="bg-primary text-primary-foreground">
      <CardContent className="flex flex-col gap-1 p-6">
        <h2 className="text-xl font-semibold">
          {greeting}, {firstName}
        </h2>
        <p className="text-sm text-primary-foreground/80">
          Here&apos;s what&apos;s happening in your workspace today.
        </p>
      </CardContent>
    </Card>
  );
}
