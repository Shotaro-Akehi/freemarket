"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export type ItemStatus = "公開中" | "交渉中" | "完了"
export type ItemCondition = "新品同様" | "使用感あり" | "ジャンク"

export interface ItemData {
  id: string
  title: string
  category: string
  condition: ItemCondition
  location: string
  status: ItemStatus
  imageUrl: string
  description?: string
  purpose?: string
  createdAt: string
  user: {
    nickname: string
  }
}

interface ItemCardProps {
  item: ItemData
  onClick?: () => void
  type?: "give" | "want"
}

const statusI18nMap: Record<ItemStatus, string> = {
  "公開中": "status.active",
  "交渉中": "status.negotiating",
  "完了": "status.completed",
}

export function ItemCard({ item, onClick, type = "give" }: ItemCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full gap-3 rounded-2xl bg-card p-3 text-left shadow-sm transition-all active:scale-[0.98] active:bg-muted/50"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
        <Image
          src={item.imageUrl || "/placeholder.svg"}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between py-0.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-[15px] font-semibold text-card-foreground">
              {item.title}
            </h3>
            <StatusBadge status={item.status} />
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">{item.category}</span>
            <span className="text-muted-foreground/40">{"•"}</span>
            <span className="text-xs text-muted-foreground">{item.condition}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="text-xs">{item.location}</span>
          </div>
          <span className="text-xs text-muted-foreground">{item.user.nickname}</span>
        </div>
      </div>
    </button>
  )
}

export function StatusBadge({ status }: { status: ItemStatus }) {
  const { t } = useI18n()
  const label = t(statusI18nMap[status])

  return (
    <Badge
      className={cn(
        "shrink-0 text-[10px] font-medium",
        status === "公開中" && "bg-success/10 text-success hover:bg-success/10",
        status === "交渉中" && "bg-warning/10 text-warning hover:bg-warning/10",
        status === "完了" && "bg-muted text-muted-foreground hover:bg-muted"
      )}
    >
      {label}
    </Badge>
  )
}
