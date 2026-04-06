import { ArrowRight, Layers, Paintbrush, Zap, GitBranch, Eye, Box } from "lucide-react";

const FEATURES = [
  {
    icon: Eye,
    title: "Visual Reconnaissance",
    description:
      "Captures full-page screenshots, extracts design tokens, and maps every interaction pattern automatically.",
  },
  {
    icon: Paintbrush,
    title: "Design Token Extraction",
    description:
      "Pulls exact colors (oklch), typography, spacing scales, and border radii straight from computed styles.",
  },
  {
    icon: Layers,
    title: "Component Specification",
    description:
      "Generates detailed spec files with DOM structure, CSS values, states, and responsive breakpoints.",
  },
  {
    icon: GitBranch,
    title: "Parallel Builder Agents",
    description:
      "Dispatches isolated agents in git worktrees — each section builds concurrently, then merges cleanly.",
  },
  {
    icon: Zap,
    title: "Zero-Guess Rebuilds",
    description:
      "Builders receive exact getComputedStyle() values, interaction models, and real content. No placeholders.",
  },
  {
    icon: Box,
    title: "Production-Ready Output",
    description:
      "Ships a clean Next.js 16 + Tailwind v4 + shadcn/ui codebase with TypeScript strict mode.",
  },
] as const;

const STEPS = [
  { step: "01", title: "Point", description: "Provide one or more target URLs" },
  { step: "02", title: "Forge", description: "AI agents extract, spec, and build in parallel" },
  { step: "03", title: "Ship", description: "Get a production-ready Next.js codebase" },
] as const;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center gap-6 px-6 py-32 text-center">
        <span className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
          Open Source &middot; MIT License
        </span>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
          Reconstruct any website with{" "}
          <span className="text-primary">SiteForge AI</span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          AI-driven design extraction and component generation. Turn any live
          site into a clean, modern Next.js codebase — pixel-perfect and
          production-ready.
        </p>
        <div className="flex gap-4">
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            How it works <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/suzuki0228/ai-website-cloner-template"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold transition hover:bg-secondary"
          >
            View on GitHub
          </a>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12 px-6 py-24"
      >
        <h2 className="text-3xl font-bold tracking-tight">
          Three steps. One command.
        </h2>
        <div className="grid w-full gap-8 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
            >
              <span className="text-4xl font-bold text-primary/30">
                {s.step}
              </span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-secondary/50 px-6 py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
          <h2 className="text-3xl font-bold tracking-tight">
            Built for precision
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
              >
                <f.icon className="h-8 w-8 text-primary" />
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center gap-6 px-6 py-24 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Ready to forge?
        </h2>
        <p className="max-w-md text-muted-foreground">
          Clone the repo, install dependencies, and run{" "}
          <code className="rounded bg-secondary px-2 py-0.5 font-mono text-sm text-foreground">
            /clone-website
          </code>{" "}
          to get started.
        </p>
        <pre className="rounded-lg border border-border bg-card px-6 py-4 font-mono text-sm">
          git clone https://github.com/suzuki0228/ai-website-cloner-template.git
        </pre>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        <p>
          SiteForge AI &mdash; Built by{" "}
          <a
            href="https://github.com/suzuki0228"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            suzuki0228
          </a>
          . Based on{" "}
          <a
            href="https://github.com/JCodesMore/ai-website-cloner-template"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            ai-website-cloner-template
          </a>{" "}
          by JCodesMore.
        </p>
      </footer>
    </main>
  );
}
