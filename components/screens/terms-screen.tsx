"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Ban, Trash2 } from "lucide-react"

interface TermsScreenProps {
  onAgree: () => void
  onDisagree: () => void
}

export function TermsScreen({ onAgree, onDisagree }: TermsScreenProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-8">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-6 text-center">
            <h1 className="text-xl font-bold text-foreground">利用規約への同意</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              以下の重要事項をご確認ください
            </p>
          </div>

          {/* Terms Cards */}
          <div className="space-y-3">
            <TermCard
              icon={Ban}
              iconColor="text-destructive"
              iconBg="bg-destructive/10"
              title="転売禁止"
              description="このアプリで受け取った物品をメルカリ・ヤフオク等で転売することは禁止です。発覚した場合、アカウント停止となります。"
            />
            <TermCard
              icon={AlertTriangle}
              iconColor="text-warning"
              iconBg="bg-warning/10"
              title="金銭授受禁止"
              description="送料・お礼・謝礼など、いかなる名目でも金銭のやり取りは禁止です。完全無料での譲渡のみ許可されます。"
            />
            <TermCard
              icon={Trash2}
              iconColor="text-primary"
              iconBg="bg-primary/10"
              title="不法投棄禁止"
              description="受け取った物品の不法投棄は法律違反です。不要になった場合は適切な方法で処分してください。"
            />
          </div>

          {/* Buttons */}
          <div className="mt-6 space-y-3">
            <Button
              onClick={onAgree}
              className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg shadow-primary/20"
            >
              同意して始める
            </Button>
            <Button
              onClick={onDisagree}
              variant="secondary"
              className="h-12 w-full rounded-2xl text-base"
            >
              同意しない
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function TermCard({
  icon: Icon,
  iconColor,
  iconBg,
  title,
  description,
}: {
  icon: typeof Ban
  iconColor: string
  iconBg: string
  title: string
  description: string
}) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="flex gap-4 p-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-card-foreground">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
