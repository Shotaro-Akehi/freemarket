"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Ban, Trash2 } from "lucide-react"
import { useI18n } from "@/lib/i18n"

interface TermsScreenProps {
  onAgree: () => void
  onDisagree: () => void
}

export function TermsScreen({ onAgree, onDisagree }: TermsScreenProps) {
  const { t } = useI18n()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-8">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center">
            <h1 className="text-xl font-bold text-foreground">{t("terms.title")}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{t("terms.subtitle")}</p>
          </div>
          <div className="space-y-3">
            <TermCard icon={Ban} iconColor="text-destructive" iconBg="bg-destructive/10" title={t("terms.noResale")} description={t("terms.noResale.desc")} />
            <TermCard icon={AlertTriangle} iconColor="text-warning" iconBg="bg-warning/10" title={t("terms.noMoney")} description={t("terms.noMoney.desc")} />
            <TermCard icon={Trash2} iconColor="text-primary" iconBg="bg-primary/10" title={t("terms.noDumping")} description={t("terms.noDumping.desc")} />
          </div>
          <div className="mt-6 space-y-3">
            <Button onClick={onAgree} className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg shadow-primary/20">{t("terms.agree")}</Button>
            <Button onClick={onDisagree} variant="secondary" className="h-12 w-full rounded-2xl text-base">{t("terms.disagree")}</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function TermCard({ icon: Icon, iconColor, iconBg, title, description }: { icon: typeof Ban; iconColor: string; iconBg: string; title: string; description: string }) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="flex gap-4 p-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-card-foreground">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  )
}
