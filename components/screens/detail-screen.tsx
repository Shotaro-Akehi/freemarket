"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge, type ItemData } from "@/components/item-card"
import { ChevronLeft, MapPin, User, ChevronRight, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

interface DetailScreenProps {
  item: ItemData
  type: "give" | "want"
  onBack: () => void
  onContact: () => void
}

export function DetailScreen({ item, type, onBack, onContact }: DetailScreenProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const images = [item.imageUrl, item.imageUrl, item.imageUrl] // Simulated multiple images

  const isNegotiating = item.status === "交渉中"
  const isCompleted = item.status === "完了"
  const canContact = !isNegotiating && !isCompleted

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Header */}
      <div className="absolute top-12 left-0 right-0 z-10 flex items-center justify-between px-3 py-2">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur-sm"
          aria-label="戻る"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <StatusBadge status={item.status} />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Image Carousel */}
        <div className="relative aspect-square w-full bg-muted">
          <Image
            src={images[currentImage] || "/placeholder.svg"}
            alt={item.title}
            fill
            className="object-cover"
          />
          {/* Image Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentImage(index)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all",
                  currentImage === index
                    ? "bg-primary w-4"
                    : "bg-background/60"
                )}
                aria-label={`画像${index + 1}に移動`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-4">
          {/* Title & Meta */}
          <h1 className="text-xl font-bold text-foreground">{item.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{item.category}</Badge>
            <Badge variant="secondary">{item.condition}</Badge>
          </div>

          {/* Description */}
          <div className="mt-4">
            <h2 className="text-sm font-semibold text-foreground">
              {type === "give" ? "商品説明" : "用途・熱意"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {item.description || item.purpose || "説明文がありません。"}
            </p>
          </div>

          {/* Location Card */}
          <div className="mt-4 rounded-2xl bg-card p-4 shadow-sm">
            <h2 className="mb-2 text-sm font-semibold text-foreground">受け渡し場所</h2>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{item.location}</p>
                <p className="text-xs text-muted-foreground">キャンパス内</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          {/* User Card */}
          <div className="mt-4 rounded-2xl bg-card p-4 shadow-sm">
            <h2 className="mb-2 text-sm font-semibold text-foreground">
              {type === "give" ? "出品者" : "募集者"}
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <User className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground">{item.user.name}</p>
                  <Shield className="h-4 w-4 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">{item.user.department}</p>
              </div>
            </div>
          </div>

          {/* Negotiating Notice */}
          {isNegotiating && (
            <div className="mt-4 rounded-2xl bg-warning/10 p-4">
              <p className="text-center text-sm font-medium text-warning">
                現在1名と交渉中です
              </p>
            </div>
          )}

          {/* Completed Notice */}
          {isCompleted && (
            <div className="mt-4 rounded-2xl bg-muted p-4">
              <p className="text-center text-sm font-medium text-muted-foreground">
                この取引は完了しました
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CTA Button */}
      <div className="shrink-0 border-t border-border bg-card px-5 py-4">
        <Button
          onClick={canContact ? onContact : undefined}
          disabled={!canContact}
          className={cn(
            "h-14 w-full rounded-2xl text-base font-semibold transition-all",
            canContact && "shadow-lg shadow-primary/20"
          )}
        >
          {isCompleted
            ? "完了済み"
            : isNegotiating
            ? "交渉中"
            : type === "give"
            ? "問い合わせる"
            : "譲る（連絡する）"}
        </Button>
      </div>
    </div>
  )
}
