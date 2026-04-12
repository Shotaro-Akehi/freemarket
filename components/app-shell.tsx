"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { Home, Plus, MessageCircle, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"

type TabId = "home" | "post" | "chat" | "profile"

interface AppShellProps {
  children: React.ReactNode
  unreadCount?: number
}

function getActiveTab(pathname: string): TabId {
  if (pathname === "/post") return "post"
  if (pathname.startsWith("/chat")) return "chat"
  if (pathname.startsWith("/profile")) return "profile"
  return "home"
}

export function AppShell({ children, unreadCount = 0 }: AppShellProps) {
  const pathname = usePathname()
  const { t } = useI18n()

  const tabs: { id: TabId; href: string; label: string; icon: typeof Home }[] = [
    { id: "home", href: "/", label: t("nav.home"), icon: Home },
    { id: "post", href: "/post", label: "", icon: Plus },
    { id: "chat", href: "/chat", label: t("nav.chat"), icon: MessageCircle },
    { id: "profile", href: "/profile", label: t("nav.mypage"), icon: User },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-border lg:bg-card">
        <div className="flex h-16 items-center gap-3 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <svg viewBox="0 0 48 48" className="h-5 w-5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M24 4L4 16l20 12 20-12L24 4z" />
              <path d="M4 32l20 12 20-12" />
              <path d="M4 24l20 12 20-12" />
            </svg>
          </div>
          <span className="text-lg font-bold text-foreground">CampusShare</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = getActiveTab(pathname) === tab.id
            const isPost = tab.id === "post"
            const isChat = tab.id === "chat"
            return (
              <Link key={tab.id} href={tab.href} className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                isPost && "mt-4 bg-primary text-primary-foreground hover:bg-primary/90",
                !isPost && isActive && "bg-primary/10 text-primary",
                !isPost && !isActive && "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}>
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {isChat && unreadCount > 0 && (
                    <span className="absolute -top-1 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </div>
                {isPost ? t("nav.newPost") : tab.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      <main className="flex flex-1 flex-col pb-20 lg:pb-0">{children}</main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-20 items-start justify-around border-t border-border bg-card px-2 pt-2 lg:hidden">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = getActiveTab(pathname) === tab.id
          const isPost = tab.id === "post"
          const isChat = tab.id === "chat"
          if (isPost) {
            return (
              <Link key={tab.id} href={tab.href} className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform active:scale-95" aria-label={t("nav.post")}>
                <Plus className="h-6 w-6" strokeWidth={2.5} />
              </Link>
            )
          }
          return (
            <Link key={tab.id} href={tab.href} className={cn("relative flex min-w-[60px] flex-col items-center gap-1 py-1 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} aria-current={isActive ? "page" : undefined}>
              <div className="relative">
                <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
                {isChat && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
