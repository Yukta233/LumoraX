export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="text-sm font-medium text-primary">About LumoraX</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            We&apos;re starting with the boring part — and doing it properly
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Most document tools rush to add AI before the basics are solid. LumoraX is
            being built the other way around: a clean, scalable foundation for storage,
            authentication, and organization first. Intelligent search, retrieval, and
            AI agents are coming — but only once the workspace underneath them is one
            your company can actually trust.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            That means real authentication with rotating refresh tokens, documents
            stored in S3 rather than a database blob, and a schema that won&apos;t need to
            be rebuilt when the next phase lands.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-white p-8 shadow-card">
          <dl className="grid grid-cols-2 gap-8">
            <div>
              <dt className="text-sm text-muted">File types</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">PDF · DOCX · TXT</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Storage</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">AWS S3</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Auth</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">JWT + refresh</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Status</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">Phase 1</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
