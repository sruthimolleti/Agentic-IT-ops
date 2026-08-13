import { BrandPanel } from "@/components/brand-panel"

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
      <BrandPanel />
      <div className="relative flex min-h-dvh flex-col items-center justify-center px-5 py-10 sm:px-8">
        {/* Mobile glow accent */}
        <div
          className="animate-glow pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[90px] lg:hidden"
          aria-hidden="true"
        />
        <div className="relative w-full max-w-sm">{children}</div>
      </div>
    </main>
  )
}
