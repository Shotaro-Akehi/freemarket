"use client"

import { useRouter } from "next/navigation"
import { ChatListScreen } from "@/components/screens/chat-list-screen"
import { mockChats } from "@/lib/mock-data"

export default function ChatPage() {
  const router = useRouter()

  return (
    <ChatListScreen
      chats={mockChats}
      onChatClick={(chat) => router.push(`/chat/${chat.id}`)}
    />
  )
}
