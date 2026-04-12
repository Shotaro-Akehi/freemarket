"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  User,
  Package,
  Search,
  History,
  FileText,
  AlertTriangle,
  LogOut,
  ChevronRight,
  Lock,
  Globe,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n"

interface ProfileScreenProps {
  onLogout: () => void
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const { user } = useAuth()
  const { t, locale, setLocale } = useI18n()

  const stats = { giving: 3, wanting: 2, completed: 5 }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-background">
      {/* Header */}
      <div className="shrink-0 bg-card px-4 pb-4 pt-4 shadow-sm lg:px-6">
        <h1 className="mb-4 text-lg font-bold text-foreground lg:text-xl">{t("profile.title")}</h1>

        <div className="mx-auto max-w-2xl">
          {/* Profile Card - nickname prominent */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-foreground">{user?.nickname}</h2>
              <p className="text-xs text-muted-foreground">{t("profile.publicName")}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-4 flex gap-4">
            <StatCard label={t("profile.stats.giving")} value={stats.giving} />
            <StatCard label={t("profile.stats.wanting")} value={stats.wanting} />
            <StatCard label={t("profile.stats.completed")} value={stats.completed} />
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-4 lg:px-6">
        <MenuSection title={t("profile.myItems")}>
          <MenuItem icon={Package} label={t("profile.myListings")} badge={stats.giving} />
          <MenuItem icon={Search} label={t("profile.myRequests")} badge={stats.wanting} />
          <MenuItem icon={History} label={t("profile.history")} />
        </MenuSection>

        {/* Account info - private */}
        <MenuSection title={t("profile.account")} isPrivate className="mt-4">
          <InfoRow label={t("profile.account.name")} value={user?.name || ""} />
          <InfoRow label={t("profile.account.email")} value={user?.email || ""} />
          <InfoRow label={t("profile.account.dept")} value={user?.department || ""} />
        </MenuSection>

        {/* Language Switcher */}
        <MenuSection title={t("profile.language")} className="mt-4">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <Globe className="h-5 w-5 text-muted-foreground" />
            <div className="flex flex-1 gap-2">
              <button
                type="button"
                onClick={() => setLocale("ja")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${locale === "ja" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                日本語
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${locale === "en" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                English
              </button>
            </div>
          </div>
        </MenuSection>

        <MenuSection title={t("profile.other")} className="mt-4">
          <MenuItem icon={FileText} label={t("profile.terms")} />
          <MenuItem icon={AlertTriangle} label={t("profile.report")} />
        </MenuSection>

        <div className="mt-6">
          <Button
            onClick={onLogout}
            variant="secondary"
            className="w-full rounded-xl text-destructive hover:text-destructive"
          >
            <LogOut className="mr-2 h-4 w-4" />
            {t("profile.logout")}
          </Button>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-1 flex-col items-center rounded-xl bg-muted/50 py-3">
      <span className="text-xl font-bold text-foreground">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

function MenuSection({
  title,
  children,
  className,
  isPrivate,
}: {
  title: string
  children: React.ReactNode
  className?: string
  isPrivate?: boolean
}) {
  return (
    <div className={className}>
      <h3 className="mb-2 flex items-center gap-1.5 px-1 text-sm font-medium text-muted-foreground">
        {isPrivate && <Lock className="h-3.5 w-3.5" />}
        {title}
      </h3>
      <div className="overflow-hidden rounded-2xl bg-card shadow-sm">{children}</div>
    </div>
  )
}

function MenuItem({
  icon: Icon,
  label,
  badge,
}: {
  icon: typeof Package
  label: string
  badge?: number
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 border-b border-border px-4 py-3.5 text-left transition-colors last:border-b-0 active:bg-muted/50"
    >
      <Icon className="h-5 w-5 text-muted-foreground" />
      <span className="flex-1 text-[15px] font-medium text-foreground">{label}</span>
      {badge !== undefined && badge > 0 && (
        <Badge variant="secondary" className="mr-1">{badge}</Badge>
      )}
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </button>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3.5 last:border-b-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  )
}
