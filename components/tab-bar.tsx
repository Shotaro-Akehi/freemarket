"use client"

import { cn } from "@/lib/utils"
import { Gift, Search, Plus, MessageCircle, User } from "lucide-react"

export type TabId = "give" | "want" | "post" | "chat" | "profile"

interface TabBarProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  unreadCount?: number
}

const tabs: { id: TabId; label: string; icon: typeof Gift }[] = [
  { id: "give", label: "譲", icon: Gift },
  { id: "want", label: "求", icon: Search },
  { id: "post", label: "", icon: Plus },
  { id: "chat", label: "チャット", icon: MessageCircle },
  { id: "profile", label: "マイページ", icon: User },
]

export function TabBar({ activeTab, onTabChange, unreadCount = 0 }: TabBarProps) {
  return (
    <nav className="flex h-20 shrink-0 items-start justify-around border-t border-border bg-card px-2 pt-2">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        const isPost = tab.id === "post"
        const isChat = tab.id === "chat"

        if (isPost) {
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform active:scale-95"
              aria-label="投稿"
            >
              <Plus className="h-6 w-6" strokeWidth={2.5} />
            </button>
          )
        }

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative flex min-w-[60px] flex-col items-center gap-1 py-1 transition-colors",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <div className="relative">
              <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
              {isChat && unreadCount > 0 && (
                <span className="absolute -top-1 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
