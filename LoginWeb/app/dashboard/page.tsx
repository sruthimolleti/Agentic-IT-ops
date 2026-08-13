"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Activity, LogOut, ShieldCheck, Server, Bell } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

const metrics = [
  { label: "MONITORS", value: "128", detail: "all reporting" },
  { label: "OPEN INCIDENTS", value: "0", detail: "last 24h" },
  { label: "AGENT ACTIONS", value: "17", detail: "auto-remediated" },
  { label: "P95 LATENCY", value: "212ms", detail: "steady" },
]

export default function DashboardPage() {
  const router = useRouter()
  const { operator, ready, logout } = useAuth()

  useEffect(() => {
    if (ready && !operator) router.replace("/login")
  }, [ready, operator, router])

  if (!ready || !operator) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background">
        <Activity className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
        <span className="sr-only">Loading console…</span>
      </main>
    )
  }

  function handleLogout() {
    logout()
    router.push("/login")
  }

  return (
    <main className="min-h-dvh bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
              <Activity className="h-4 w-4 text-primary" aria-hidden="true" />
            </div>
            <span className="font-mono text-xs tracking-widest text-foreground">
              AGENTIC.IT.OPS
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-success">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          SESSION AUTHENTICATED
        </div>
        <h1 className="mt-3 text-balance text-3xl font-semibold text-foreground">
          Welcome back, {operator.name.split(" ")[0]}.
        </h1>
        <p className="mt-1.5 text-muted-foreground">
          Signed in as <span className="text-foreground">{operator.email}</span>
        </p>

        <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-border bg-card/60 p-5">
              <p className="font-mono text-[0.6rem] tracking-[0.2em] text-muted-foreground">
                {m.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{m.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{m.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card/60 p-6">
            <div className="flex items-center gap-2 text-foreground">
              <Server className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2 className="font-medium">Infrastructure</h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              All 128 monitored services are reporting healthy. Autonomous agents are watching
              thresholds and will remediate on breach.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card/60 p-6">
            <div className="flex items-center gap-2 text-foreground">
              <Bell className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2 className="font-medium">Alerts</h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              No active pages. Your on-call rotation is quiet — the last auto-remediation resolved a
              latency spike 3 hours ago.
            </p>
          </div>
        </section>

        <p className="mt-8 font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground">
          UPLINK_ESTABLISHED_ // MOCK SESSION (FRONTEND-ONLY DEMO)
        </p>
      </div>
    </main>
  )
}
