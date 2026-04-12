"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChatBubble } from "@/components/chat-bubble"
import { StatusBadge } from "@/components/item-card"
import type { ChatRoom } from "@/components/screens/chat-list-screen"
import { ChevronLeft, Send, MapPin, Calendar, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

interface Message {
  id: string
  text: string
  timestamp: string
  isSent: boolean
  isRead?: boolean
}

interface ChatRoomScreenProps {
  chat: ChatRoom
  onBack: () => void
}

const mockMessages: Message[] = [
  {
    id: "1",
    text: "こんにちは！この商品に興味があります。",
    timestamp: "14:30",
    isSent: true,
    isRead: true,
  },
  {
    id: "2",
    text: "ありがとうございます！まだ受け取り手が決まっていないので、ぜひお譲りしたいです。",
    timestamp: "14:32",
    isSent: false,
  },
  {
    id: "3",
    text: "受け渡し場所はどこがご都合よろしいですか？",
    timestamp: "14:35",
    isSent: false,
  },
  {
    id: "4",
    text: "学生会館の前だと助かります！",
    timestamp: "14:40",
    isSent: true,
    isRead: true,
  },
]

export function ChatRoomScreen({ chat, onBack }: ChatRoomScreenProps) {
  const { t } = useI18n()
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [inputText, setInputText] = useState("")

  const isCompleted = chat.status === "完了"

  const sendMessage = () => {
    if (!inputText.trim() || isCompleted) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      timestamp: new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }),
      isSent: true,
    }
    setMessages([...messages, newMessage])
    setInputText("")
  }

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Header */}
      <div className="shrink-0 border-b border-border bg-card px-2 py-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            aria-label={t("common.back")}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-semibold text-foreground">
              {chat.item.title}
            </p>
            <p className="text-xs text-muted-foreground">{chat.otherUser.nickname}</p>
          </div>
          <StatusBadge status={chat.status} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.text}
              timestamp={message.timestamp}
              isSent={message.isSent}
              isRead={message.isRead}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      {!isCompleted && (
        <div className="shrink-0 border-t border-border bg-card px-4 py-2">
          <div className="flex gap-2 overflow-x-auto pb-1">
            <QuickActionButton
              icon={Calendar}
              label={t("chat.quick.today")}
              onClick={() => setInputText(t("chat.quick.today.msg"))}
            />
            <QuickActionButton
              icon={Calendar}
              label={t("chat.quick.tomorrow")}
              onClick={() => setInputText(t("chat.quick.tomorrow.msg"))}
            />
            <QuickActionButton
              icon={Calendar}
              label={t("chat.quick.weekend")}
              onClick={() => setInputText(t("chat.quick.weekend.msg"))}
            />
            <QuickActionButton
              icon={MapPin}
              label={t("chat.quick.location")}
              onClick={() => setInputText(t("chat.quick.location.msg"))}
            />
          </div>
        </div>
      )}

      {/* Input / Completed State */}
      {isCompleted ? (
        <div className="shrink-0 border-t border-border bg-muted/50 px-4 py-4">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-sm font-medium">{t("chat.completedNote")}</span>
          </div>
        </div>
      ) : (
        <div className="shrink-0 border-t border-border bg-card px-4 py-3">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t("chat.input.placeholder")}
                className="max-h-24 min-h-[44px] w-full resize-none rounded-2xl bg-muted px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
              />
            </div>
            <Button
              onClick={sendMessage}
              disabled={!inputText.trim()}
              size="icon"
              className="h-11 w-11 shrink-0 rounded-full"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>

          {/* Complete Transaction Button */}
          <Button
            variant="secondary"
            className="mt-3 w-full rounded-xl"
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            {t("chat.complete")}
          </Button>
        </div>
      )}
    </div>
  )
}

function QuickActionButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Calendar
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors active:bg-secondary/80"
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  )
}
