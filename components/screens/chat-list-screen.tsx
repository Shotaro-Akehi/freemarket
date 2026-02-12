"use client"

import { useState } from "react"
import Image from "next/image"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/empty-state"
import { cn } from "@/lib/utils"

export interface ChatRoom {
  id: string
  otherUser: {
    name: string
    avatar?: string
  }
  item: {
    id: string
    title: string
    imageUrl: string
  }
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  status: "交渉中" | "完了"
}

interface ChatListScreenProps {
  chats: ChatRoom[]
  onChatClick: (chat: ChatRoom) => void
}

export function ChatListScreen({ chats, onChatClick }: ChatListScreenProps) {
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active")

  const activeChats = chats.filter((chat) => chat.status === "交渉中")
  const completedChats = chats.filter((chat) => chat.status === "完了")

  const displayChats = activeTab === "active" ? activeChats : completedChats

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Header */}
      <div className="shrink-0 bg-card px-4 pb-3 pt-2 shadow-sm">
        <h1 className="mb-3 text-lg font-bold text-foreground">チャット</h1>
        
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "active" | "completed")}>
          <TabsList className="w-full">
            <TabsTrigger value="active" className="flex-1">
              進行中
              {activeChats.length > 0 && (
                <Badge className="ml-2 bg-primary/20 text-primary hover:bg-primary/20">
                  {activeChats.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex-1">
              完了
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {displayChats.length > 0 ? (
          <div className="divide-y divide-border">
            {displayChats.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                onClick={() => onChatClick(chat)}
              />
            ))}
          </div>
        ) : (
          <EmptyState type="no-chats" />
        )}
      </div>
    </div>
  )
}

function ChatListItem({
  chat,
  onClick,
}: {
  chat: ChatRoom
  onClick: () => void
}) {
  const hasUnread = chat.unreadCount > 0

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full gap-3 bg-card px-4 py-3 text-left transition-colors active:bg-muted/50"
    >
      {/* Item Image */}
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
        <Image
          src={chat.item.imageUrl || "/placeholder.svg"}
          alt={chat.item.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <span className={cn(
            "truncate text-[15px]",
            hasUnread ? "font-semibold text-foreground" : "font-medium text-foreground"
          )}>
            {chat.otherUser.name}
          </span>
          <span className="shrink-0 text-xs text-muted-foreground">
            {chat.lastMessageTime}
          </span>
        </div>
        <p className="truncate text-sm text-muted-foreground">
          {chat.item.title}
        </p>
        <p className={cn(
          "truncate text-sm",
          hasUnread ? "font-medium text-foreground" : "text-muted-foreground"
        )}>
          {chat.lastMessage}
        </p>
      </div>

      {/* Unread Badge */}
      {hasUnread && (
        <div className="flex items-center">
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-bold text-destructive-foreground">
            {chat.unreadCount > 9 ? "9+" : chat.unreadCount}
          </span>
        </div>
      )}
    </button>
  )
}
