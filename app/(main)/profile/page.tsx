"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { ProfileScreen } from "@/components/screens/profile-screen"

export default function ProfilePage() {
  const { logout } = useAuth()
  const router = useRouter()

  return (
    <ProfileScreen
      onLogout={() => {
        logout()
        router.push("/login")
      }}
    />
  )
}
