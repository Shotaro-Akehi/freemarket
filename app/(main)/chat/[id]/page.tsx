"use client"

import { useParams, useRouter } from "next/navigation"
import { ChatRoomScreen } from "@/components/screens/chat-room-screen"
import { mockChats } from "@/lib/mock-data"

export default function ChatRoomPage() {
  const params = useParams()
  const router = useRouter()

  const chat = mockChats.find((c) => c.id === params.id)

  if (!chat) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-muted-foreground">チャットが見つかりません</p>
      </div>
    )
  }

  return (
    <ChatRoomScreen
      chat={chat}
      onBack={() => router.back()}
    />
  )
}
