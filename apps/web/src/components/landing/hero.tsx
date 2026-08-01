import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-to-b from-primary/5 to-transparent" />

      <div className="container flex flex-col items-center gap-6 pb-20 pt-24 text-center md:pt-32">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted shadow-soft">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          Built for enterprise security from day one
        </span>

        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl">
          One secure workspace for every document your company holds
        </h1>

        <p className="max-w-xl text-balance text-lg leading-relaxed text-muted">
          Upload, organize, and manage documents in a workspace built for teams —
          with intelligent search and AI agents arriving in the next phase.
        </p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/signup">
              Start for free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/login">I already have an account</Link>
          </Button>
        </div>

        <p className="pt-2 text-xs text-muted">No credit card required · Free during early access</p>
      </div>
    </section>
  );
}
