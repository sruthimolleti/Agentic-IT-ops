"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"

export type Operator = {
  name: string
  email: string
}

type StoredUser = Operator & { password: string }

type AuthResult = { ok: true } | { ok: false; error: string }

type AuthContextValue = {
  operator: Operator | null
  ready: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  register: (name: string, email: string, password: string) => Promise<AuthResult>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const USERS_KEY = "aio.users"
const SESSION_KEY = "aio.session"

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return []
  try {
    return JSON.parse(window.localStorage.getItem(USERS_KEY) || "[]")
  } catch {
    return []
  }
}

function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// Simulate realistic network latency for the mock backend.
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [operator, setOperator] = useState<Operator | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY)
      if (raw) setOperator(JSON.parse(raw))
    } catch {
      // ignore corrupt session
    }
    setReady(true)
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    await delay(600)
    const users = readUsers()
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!found || found.password !== password) {
      return { ok: false, error: "Invalid credentials. Check your identifier and passcode." }
    }
    const session: Operator = { name: found.name, email: found.email }
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setOperator(session)
    return { ok: true }
  }, [])

  const register = useCallback(
    async (name: string, email: string, password: string): Promise<AuthResult> => {
      await delay(700)
      const users = readUsers()
      const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
      if (exists) {
        return { ok: false, error: "An operator with this email already exists." }
      }
      const next: StoredUser = { name: name.trim(), email: email.trim(), password }
      writeUsers([...users, next])
      const session: Operator = { name: next.name, email: next.email }
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
      setOperator(session)
      return { ok: true }
    },
    [],
  )

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_KEY)
    setOperator(null)
  }, [])

  return (
    <AuthContext.Provider value={{ operator, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
