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
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ProfileScreenProps {
  onLogout: () => void
}

interface UserData {
  name: string
  email: string
  department: string
  stats: {
    giving: number
    wanting: number
    completed: number
  }
}

const mockUser: UserData = {
  name: "山田 太郎",
  email: "t*****@university.ac.jp",
  department: "工学部 情報工学科",
  stats: {
    giving: 3,
    wanting: 2,
    completed: 5,
  },
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-background">
      {/* Header */}
      <div className="shrink-0 bg-card px-4 pb-4 pt-2 shadow-sm">
        <h1 className="mb-4 text-lg font-bold text-foreground">マイページ</h1>
        
        {/* Profile Card */}
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground">{mockUser.name}</h2>
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">{mockUser.department}</p>
            <p className="text-xs text-muted-foreground">{mockUser.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 flex gap-4">
          <StatCard label="出品中" value={mockUser.stats.giving} />
          <StatCard label="募集中" value={mockUser.stats.wanting} />
          <StatCard label="完了" value={mockUser.stats.completed} />
        </div>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 px-4 py-4">
        {/* My Items */}
        <MenuSection title="マイアイテム">
          <MenuItem
            icon={Package}
            label="出品した商品"
            badge={mockUser.stats.giving}
          />
          <MenuItem
            icon={Search}
            label="募集した商品"
            badge={mockUser.stats.wanting}
          />
          <MenuItem
            icon={History}
            label="取引履歴"
          />
        </MenuSection>

        {/* Settings */}
        <MenuSection title="その他" className="mt-4">
          <MenuItem
            icon={FileText}
            label="利用規約"
          />
          <MenuItem
            icon={AlertTriangle}
            label="通報・問い合わせ"
          />
        </MenuSection>

        {/* Logout */}
        <div className="mt-6">
          <Button
            onClick={onLogout}
            variant="secondary"
            className="w-full rounded-xl text-destructive hover:text-destructive"
          >
            <LogOut className="mr-2 h-4 w-4" />
            ログアウト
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
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <h3 className="mb-2 px-1 text-sm font-medium text-muted-foreground">
        {title}
      </h3>
      <div className="overflow-hidden rounded-2xl bg-card shadow-sm">
        {children}
      </div>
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
        <Badge variant="secondary" className="mr-1">
          {badge}
        </Badge>
      )}
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </button>
  )
}
