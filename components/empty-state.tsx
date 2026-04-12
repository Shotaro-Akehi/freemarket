"use client"

import { cn } from "@/lib/utils"
import { Package, MessageCircle, Search, FileQuestion } from "lucide-react"
import { useI18n } from "@/lib/i18n"

type EmptyStateType = "no-items" | "no-search" | "no-chats" | "default"

interface EmptyStateProps {
  type?: EmptyStateType
  title?: string
  description?: string
  className?: string
}

const iconMap: Record<EmptyStateType, typeof Package> = {
  "no-items": Package,
  "no-search": Search,
  "no-chats": MessageCircle,
  default: FileQuestion,
}

const i18nKeys: Record<EmptyStateType, { title: string; desc: string }> = {
  "no-items": { title: "empty.noItems", desc: "empty.noItems.desc" },
  "no-search": { title: "empty.noSearch", desc: "empty.noSearch.desc" },
  "no-chats": { title: "empty.noChats", desc: "empty.noChats.desc" },
  default: { title: "empty.noData", desc: "empty.noData.desc" },
}

export function EmptyState({
  type = "default",
  title,
  description,
  className,
}: EmptyStateProps) {
  const { t } = useI18n()
  const Icon = iconMap[type]
  const keys = i18nKeys[type]

  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-4 px-8 py-12 text-center",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-foreground">
          {title || t(keys.title)}
        </h3>
        <p className="whitespace-pre-line text-sm text-muted-foreground">
          {description || t(keys.desc)}
        </p>
      </div>
    </div>
  )
}
