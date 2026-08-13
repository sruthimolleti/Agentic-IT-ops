"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, Loader2, AlertCircle, Activity } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { Field } from "@/components/field"

type Mode = "login" | "register"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  const { login, register } = useAuth()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isRegister = mode === "register"

  function validate(): string | null {
    if (isRegister && name.trim().length < 2) return "Enter your full name (min 2 characters)."
    if (!EMAIL_RE.test(email.trim())) return "Enter a valid email address."
    if (password.length < 8) return "Passcode must be at least 8 characters."
    return null
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const invalid = validate()
    if (invalid) {
      setError(invalid)
      return
    }
    setLoading(true)
    const result = isRegister
      ? await register(name, email, password)
      : await login(email, password)
    setLoading(false)

    if (result.ok) {
      router.push("/dashboard")
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="animate-fade-up rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3 lg:hidden">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
          <Activity className="h-4 w-4 text-primary" aria-hidden="true" />
        </div>
        <span className="font-mono text-xs tracking-widest text-foreground">AGENTIC.IT.OPS</span>
      </div>

      <span className="inline-block rounded-md bg-muted px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-muted-foreground">
        {isRegister ? "PROVISION.ACCESS" : "SECURE.ACCESS"}
      </span>
      <h2 className="mt-4 text-2xl font-semibold text-foreground">
        {isRegister ? "Create operator account" : "Operator sign in"}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {isRegister
          ? "Provision credentials to access the operations console."
          : "Authenticate to reach your incident and monitoring console."}
      </p>

      <form onSubmit={onSubmit} className="mt-7 space-y-5" noValidate>
        {isRegister && (
          <Field
            id="name"
            label="Full name"
            value={name}
            onChange={setName}
            placeholder="Ada Lovelace"
            autoComplete="name"
            required
          />
        )}
        <Field
          id="email"
          label="Identifier"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="operator@domain.net"
          autoComplete="email"
          required
        />
        <Field
          id="password"
          label="Passcode"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="••••••••••"
          autoComplete={isRegister ? "new-password" : "current-password"}
          required
        />

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {isRegister ? "Provisioning…" : "Authenticating…"}
            </>
          ) : (
            <>
              {isRegister ? "Create account" : "Initialize uplink"}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {isRegister ? "Already provisioned? " : "No operator account? "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {isRegister ? "Sign in" : "Create one"}
        </Link>
      </p>
    </div>
  )
}
