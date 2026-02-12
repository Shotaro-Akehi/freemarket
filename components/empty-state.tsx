"use client"

import { cn } from "@/lib/utils"
import { Package, MessageCircle, Search, FileQuestion } from "lucide-react"

type EmptyStateType = "no-items" | "no-search" | "no-chats" | "default"

interface EmptyStateProps {
  type?: EmptyStateType
  title?: string
  description?: string
  className?: string
}

const defaultContent: Record<EmptyStateType, { title: string; description: string; icon: typeof Package }> = {
  "no-items": {
    title: "投稿がありません",
    description: "まだ投稿がありません。\n最初の投稿をしてみましょう！",
    icon: Package,
  },
  "no-search": {
    title: "検索結果がありません",
    description: "別のキーワードや\nフィルターを試してみてください",
    icon: Search,
  },
  "no-chats": {
    title: "チャットがありません",
    description: "アイテムに問い合わせると\nここにチャットが表示されます",
    icon: MessageCircle,
  },
  default: {
    title: "データがありません",
    description: "表示するデータがありません",
    icon: FileQuestion,
  },
}

export function EmptyState({
  type = "default",
  title,
  description,
  className,
}: EmptyStateProps) {
  const content = defaultContent[type]
  const Icon = content.icon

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
          {title || content.title}
        </h3>
        <p className="whitespace-pre-line text-sm text-muted-foreground">
          {description || content.description}
        </p>
      </div>
    </div>
  )
}
