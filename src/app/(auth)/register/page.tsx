"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { authClient } from "@/lib/auth-client"

const roles = [
  { value: "buyer", label: "Buy" },
  { value: "seller", label: "Sell" },
]

function passwordError(password: string) {
  if (password.length < 6) return "Password must be at least 6 characters."
  if (!/[A-Z]/.test(password))
    return "Password must include at least one uppercase letter."
  if (!/[a-z]/.test(password))
    return "Password must include at least one lowercase letter."
  return ""
}

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [image, setImage] = useState("")
  const [role, setRole] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const [created, setCreated] = useState(false)

  function onImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("Choose an image file for your profile picture.")
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Profile image must be 2 MB or smaller.")
      return
    }

    setError("")
    const reader = new FileReader()
    reader.onload = () => setImage(String(reader.result))
    reader.readAsDataURL(file)
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (!name.trim()) {
      setError("Enter your name.")
      return
    }
    if (!email.trim()) {
      setError("Enter your email address.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.")
      return
    }

    const passwordMessage = passwordError(password)
    if (passwordMessage) {
      setError(passwordMessage)
      return
    }

    if (!role) {
      setError("Choose whether you want to buy or sell.")
      return
    }

    setPending(true)
    const payload = {
      name: name.trim(),
      email: email.trim(),
      password,
      image: image || undefined,
      sellerStatus:role==="seller"?"pending":null
    }
    const { error: authError } = await authClient.signUp.email(payload)
    setPending(false)

    if (authError) {
      const message = authError.message || ""
      if (/exists/i.test(message)) {
        setError("An account with this email already exists. Log in instead.")
      } else if (/password/i.test(message)) {
        setError(message)
      } else {
        setError(message || "We couldn't create your account. Try again.")
      }
      return
    }

    setCreated(true)
  }

  if (created) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-xl border bg-background p-6 text-center shadow-xs sm:p-8">
          <p
            role="status"
            className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-700 dark:text-emerald-400"
          >
            Your account has been created.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Log in with your email and password to start using Bechedaw.com.
          </p>
          <Button href="/login" className="mt-6 h-10 w-full">
            Go to login
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-xl border bg-background p-6 shadow-xs sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Free to join, free to list.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="Create a password"
              aria-describedby="password-hint"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 h-10"
            />
            <p
              id="password-hint"
              className="mt-1.5 text-xs text-muted-foreground"
            >
              At least 6 characters, with one uppercase and one lowercase
              letter.
            </p>
          </div>

          <div>
            <label htmlFor="image" className="text-sm font-medium">
              Profile image
            </label>
            <Input
              id="image"
              type="file"
              name="image"
              accept="image/*"
              onChange={onImageChange}
              className="mt-1.5 h-auto cursor-pointer py-2 file:cursor-pointer"
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Optional, up to 2 MB.
            </p>
          </div>

          <fieldset>
            <legend className="text-sm font-medium">I want to</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {roles.map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                    role === option.value
                      ? "border-foreground bg-muted font-medium"
                      : "border-input hover:bg-muted/60"
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={option.value}
                    checked={role === option.value}
                    onChange={(event) => setRole(event.target.value)}
                    className="size-4 accent-primary"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          <Button type="submit" disabled={pending} className="h-10 w-full">
            {pending ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  )
}
