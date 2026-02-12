"use client"

import { Button } from "@/components/ui/button"
import { ShieldCheck, Building2 } from "lucide-react"

interface LoginScreenProps {
  onLogin: () => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="flex flex-1 flex-col bg-background px-6 pt-8">
      {/* Header */}
      <div className="flex flex-1 flex-col items-center justify-center">
        {/* Logo */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20">
          <svg
            viewBox="0 0 48 48"
            className="h-12 w-12 text-primary-foreground"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 4L4 16l20 12 20-12L24 4z" />
            <path d="M4 32l20 12 20-12" />
            <path d="M4 24l20 12 20-12" />
          </svg>
        </div>
        
        <div className="mt-6 text-center">
          <h1 className="text-2xl font-bold text-foreground">学内専用</h1>
          <h2 className="text-2xl font-bold text-foreground">物品譲渡</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            不用品を無料で譲り合える
            <br />
            学内限定プラットフォーム
          </p>
        </div>
      </div>
      
      {/* Login Section */}
      <div className="space-y-4 pb-8">
        <Button
          onClick={onLogin}
          className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg shadow-primary/20"
        >
          <Building2 className="mr-2 h-5 w-5" />
          学内IDでログイン（SSO）
        </Button>
        
        {/* Notes */}
        <div className="space-y-2 rounded-2xl bg-muted/50 p-4">
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-xs text-muted-foreground">
              学内メール（@university.ac.jp）のみ利用可
            </p>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <p className="text-xs text-muted-foreground">
              金銭授受・転売禁止
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
