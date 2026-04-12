"use client"

import { useRouter } from "next/navigation"
import { HomeScreen } from "@/components/screens/home-screen"
import { mockGiveItems, mockWantItems } from "@/lib/mock-data"

export default function HomePage() {
  const router = useRouter()

  return (
    <HomeScreen
      giveItems={mockGiveItems}
      wantItems={mockWantItems}
      onItemClick={(item, type) => router.push(`/item/${item.id}?type=${type}`)}
    />
  )
}
