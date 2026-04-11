"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { TermsScreen } from "@/components/screens/terms-screen"

export default function TermsPage() {
  const { user, isLoading, agreeTerms, hasAgreedTerms, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login")
    }
    if (!isLoading && user && hasAgreedTerms) {
      router.replace("/")
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isLoading, hasAgreedTerms])

  if (isLoading || !user || hasAgreedTerms) return null

  return (
    <TermsScreen
      onAgree={() => {
        agreeTerms()
        router.push("/")
      }}
      onDisagree={() => {
        logout()
        router.push("/login")
      }}
    />
  )
}
