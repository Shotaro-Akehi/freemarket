"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { LoginScreen } from "@/components/screens/login-screen"
import { RegisterScreen } from "@/components/screens/register-screen"

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const { user, isLoading, login, register, hasAgreedTerms } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.replace(hasAgreedTerms ? "/" : "/terms")
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isLoading])

  if (isLoading || user) return null

  if (mode === "register") {
    return (
      <RegisterScreen
        onRegister={async (nickname, name, email, department, password) => {
          const result = await register(nickname, name, email, department, password)
          if (result.success) {
            router.push("/terms")
          }
          return result
        }}
        onSwitchToLogin={() => setMode("login")}
      />
    )
  }

  return (
    <LoginScreen
      onLogin={async (email, password) => {
        const result = await login(email, password)
        if (result.success) {
          router.push("/terms")
        }
        return result
      }}
      onSwitchToRegister={() => setMode("register")}
    />
  )
}
