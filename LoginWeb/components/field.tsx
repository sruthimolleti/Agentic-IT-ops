"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

type FieldProps = {
  id: string
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  autoComplete?: string
  required?: boolean
}

export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  required,
}: FieldProps) {
  const [reveal, setReveal] = useState(false)
  const isPassword = type === "password"
  const inputType = isPassword && reveal ? "text" : type

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground"
      >
        {label.toUpperCase()}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-ring/40"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label={reveal ? "Hide passcode" : "Show passcode"}
          >
            {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  )
}
