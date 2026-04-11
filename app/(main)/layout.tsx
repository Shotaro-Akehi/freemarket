"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { AppShell } from "@/components/app-shell"
import { mockChats } from "@/lib/mock-data"

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, hasAgreedTerms } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.replace("/login")
      } else if (!hasAgreedTerms) {
        router.replace("/terms")
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isLoading, hasAgreedTerms])

  if (isLoading || !user || !hasAgreedTerms) return null

  const totalUnread = mockChats
    .filter((c) => c.status === "交渉中")
    .reduce((sum, c) => sum + c.unreadCount, 0)

  return <AppShell unreadCount={totalUnread}>{children}</AppShell>
}
