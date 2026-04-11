"use client"

import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { HomeScreen } from "@/components/screens/home-screen"
import { mockGiveItems, mockWantItems } from "@/lib/mock-data"

export default function HomePage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const tab = searchParams.get("tab") === "want" ? "want" : "give"

  return (
    <HomeScreen
      type={tab}
      items={tab === "give" ? mockGiveItems : mockWantItems}
      onItemClick={(item) => router.push(`/item/${item.id}?type=${tab}`)}
    />
  )
}
