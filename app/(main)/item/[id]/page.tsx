"use client"

import { useParams, useSearchParams, useRouter } from "next/navigation"
import { DetailScreen } from "@/components/screens/detail-screen"
import { mockGiveItems, mockWantItems } from "@/lib/mock-data"

export default function ItemDetailPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const type = searchParams.get("type") === "want" ? "want" : "give"
  const allItems = [...mockGiveItems, ...mockWantItems]
  const item = allItems.find((i) => i.id === params.id)

  if (!item) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-muted-foreground">商品が見つかりません</p>
      </div>
    )
  }

  return (
    <DetailScreen
      item={item}
      type={type}
      onBack={() => router.back()}
      onContact={() => router.push("/chat")}
    />
  )
}
