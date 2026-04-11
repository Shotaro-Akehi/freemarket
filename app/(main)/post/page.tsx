"use client"

import { useRouter } from "next/navigation"
import { PostScreen } from "@/components/screens/post-screen"

export default function PostPage() {
  const router = useRouter()

  return (
    <PostScreen
      onBack={() => router.back()}
      onPost={(data) => {
        console.log("[CampusShare] Post data:", data)
        router.push("/")
      }}
    />
  )
}
