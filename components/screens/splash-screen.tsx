"use client"

import { Spinner } from "@/components/ui/spinner"

export function SplashScreen() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-background">
      {/* University Logo Placeholder */}
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-primary shadow-xl shadow-primary/20">
        <svg
          viewBox="0 0 48 48"
          className="h-14 w-14 text-primary-foreground"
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
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground">CampusShare</h1>
        <p className="mt-1 text-sm text-muted-foreground">学内物品譲渡プラットフォーム</p>
      </div>
      
      <Spinner className="h-6 w-6 text-primary" />
    </div>
  )
}
