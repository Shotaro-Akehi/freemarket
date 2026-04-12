"use client"

import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

interface ChatBubbleProps {
  message: string
  timestamp: string
  isSent: boolean
  isRead?: boolean
}

export function ChatBubble({
  message,
  timestamp,
  isSent,
  isRead,
}: ChatBubbleProps) {
  const { t } = useI18n()

  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        isSent ? "items-end" : "items-start"
      )}
    >
      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
          isSent
            ? "rounded-br-md bg-primary text-primary-foreground"
            : "rounded-bl-md bg-card text-card-foreground shadow-sm"
        )}
      >
        {message}
      </div>
      <div className="flex items-center gap-1 px-1">
        <span className="text-[11px] text-muted-foreground">{timestamp}</span>
        {isSent && isRead && (
          <span className="text-[11px] text-primary">{t("chat.read")}</span>
        )}
      </div>
    </div>
  )
}
