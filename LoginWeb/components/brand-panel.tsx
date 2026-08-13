import { Activity } from "lucide-react"

const signals = [
  { label: "UPTIME", value: "99.98%" },
  { label: "INCIDENTS", value: "0 OPEN" },
  { label: "AGENTS", value: "42 LIVE" },
]

export function BrandPanel() {
  return (
    <section
      aria-hidden="false"
      className="relative hidden overflow-hidden bg-background lg:flex lg:flex-col lg:justify-between lg:p-12"
    >
      {/* Signature glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-glow absolute -left-40 top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_50%,transparent_0%,var(--color-background)_70%)]" />
      </div>

      <div className="relative flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-muted-foreground">
        <span className="inline-block h-2 w-2 rounded-full bg-success" />
        SYS.CORE // ON-LINE
      </div>

      <div className="relative max-w-md">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/30">
            <Activity className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <span className="font-mono text-sm tracking-widest text-foreground">AGENTIC.IT.OPS</span>
        </div>
        <h1 className="text-balance text-4xl font-semibold leading-tight text-foreground">
          Autonomous operations for teams that can&apos;t afford downtime.
        </h1>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Monitor, detect, and remediate across your entire stack — with agents that act before your
          pager does.
        </p>
      </div>

      <dl className="relative grid grid-cols-3 gap-4">
        {signals.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-card/60 px-4 py-3">
            <dt className="font-mono text-[0.6rem] tracking-[0.2em] text-muted-foreground">
              {s.label}
            </dt>
            <dd className="mt-1 font-mono text-sm text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
