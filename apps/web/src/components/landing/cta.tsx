import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section className="border-t border-border bg-white py-20">
      <div className="container flex flex-col items-center gap-6 rounded-lg bg-primary/5 px-6 py-16 text-center">
        <h2 className="max-w-xl text-balance text-3xl font-bold tracking-tight text-foreground">
          Give your documents a home that&apos;s actually organized
        </h2>
        <p className="max-w-md text-muted">
          Set up your workspace in a couple of minutes — no credit card, no setup calls.
        </p>
        <Button size="lg" asChild>
          <Link href="/signup">
            Create your workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
