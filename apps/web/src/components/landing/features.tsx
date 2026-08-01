import { FolderLock, UploadCloud, Users2, History, Search, Shield } from "lucide-react";

const features = [
  {
    icon: UploadCloud,
    title: "Fast, reliable uploads",
    description: "Drag in PDFs, Word docs, or text files — they land safely in S3 with metadata tracked automatically.",
  },
  {
    icon: FolderLock,
    title: "Access that stays yours",
    description: "Every document is scoped to your account. Nothing is shared unless you decide it should be.",
  },
  {
    icon: Search,
    title: "Search that's coming",
    description: "The workspace is designed to slot in intelligent search and retrieval once phase two ships.",
  },
  {
    icon: Users2,
    title: "Built for teams",
    description: "Company profiles, shared workspaces, and role-based access — the foundation is already in the schema.",
  },
  {
    icon: History,
    title: "A clear history",
    description: "Know who uploaded what, and when, without digging through email threads or shared drives.",
  },
  {
    icon: Shield,
    title: "Security-first defaults",
    description: "Hashed passwords, rotating refresh tokens, and scoped S3 access — not bolted on after the fact.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-border bg-white py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything a document workspace should do — nothing it shouldn&apos;t
          </h2>
          <p className="mt-4 text-muted">
            LumoraX phase one focuses on getting storage, access, and organization exactly right.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="group rounded-lg border border-border p-6 transition-shadow hover:shadow-card">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
