"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge, type ItemData } from "@/components/item-card"
import { ChevronLeft, MapPin, User, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

interface DetailScreenProps {
  item: ItemData
  type: "give" | "want"
  onBack: () => void
  onContact: () => void
}

export function DetailScreen({ item, type, onBack, onContact }: DetailScreenProps) {
  const { t } = useI18n()
  const [currentImage, setCurrentImage] = useState(0)
  const images = [item.imageUrl, item.imageUrl, item.imageUrl]

  const isNegotiating = item.status === "交渉中"
  const isCompleted = item.status === "完了"
  const canContact = !isNegotiating && !isCompleted

  return (
    <div className="flex flex-1 flex-col bg-background">
      <div className="flex-1 overflow-y-auto">
        <div className="relative aspect-square w-full max-h-[480px] bg-muted">
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
            <button type="button" onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur-sm" aria-label={t("common.back")}>
              <ChevronLeft className="h-6 w-6" />
            </button>
            <StatusBadge status={item.status} />
          </div>
          <Image src={images[currentImage] || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, index) => (
              <button key={index} type="button" onClick={() => setCurrentImage(index)} className={cn("h-2 w-2 rounded-full transition-all", currentImage === index ? "bg-primary w-4" : "bg-background/60")} />
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-2xl px-5 py-4">
          <h1 className="text-xl font-bold text-foreground">{item.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{item.category}</Badge>
            <Badge variant="secondary">{item.condition}</Badge>
          </div>
          <div className="mt-4">
            <h2 className="text-sm font-semibold text-foreground">{type === "give" ? t("detail.description") : t("detail.purpose")}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description || item.purpose || t("detail.noDescription")}</p>
          </div>
          <div className="mt-4 rounded-2xl bg-card p-4 shadow-sm">
            <h2 className="mb-2 text-sm font-semibold text-foreground">{t("detail.location")}</h2>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10"><MapPin className="h-6 w-6 text-primary" /></div>
              <p className="flex-1 font-medium text-foreground">{item.location}</p>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-card p-4 shadow-sm">
            <h2 className="mb-2 text-sm font-semibold text-foreground">{type === "give" ? t("detail.seller") : t("detail.requester")}</h2>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted"><User className="h-6 w-6 text-muted-foreground" /></div>
              <div className="flex items-center gap-2">
                <p className="font-medium text-foreground">{item.user.nickname}</p>
                <Shield className="h-4 w-4 text-primary" />
              </div>
            </div>
          </div>
          {isNegotiating && (<div className="mt-4 rounded-2xl bg-warning/10 p-4"><p className="text-center text-sm font-medium text-warning">{t("detail.negotiatingNote")}</p></div>)}
          {isCompleted && (<div className="mt-4 rounded-2xl bg-muted p-4"><p className="text-center text-sm font-medium text-muted-foreground">{t("detail.completedNote")}</p></div>)}
        </div>
      </div>
      <div className="shrink-0 border-t border-border bg-card px-5 py-4">
        <div className="mx-auto max-w-2xl">
          <Button onClick={canContact ? onContact : undefined} disabled={!canContact} className={cn("h-14 w-full rounded-2xl text-base font-semibold transition-all", canContact && "shadow-lg shadow-primary/20")}>
            {isCompleted ? t("detail.done") : isNegotiating ? t("status.negotiating") : type === "give" ? t("detail.contact") : t("detail.offer")}
          </Button>
        </div>
      </div>
    </div>
  )
}
