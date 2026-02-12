"use client"

import React from "react"

import { cn } from "@/lib/utils"

interface MobileShellProps {
  children: React.ReactNode
  className?: string
}

export function MobileShell({ children, className }: MobileShellProps) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/50 p-4">
      <div
        className={cn(
          "relative h-[812px] w-[375px] overflow-hidden rounded-[44px] bg-background shadow-2xl ring-[14px] ring-foreground/10",
          className
        )}
      >
        {/* Status bar simulation */}
        <div className="absolute top-0 left-0 right-0 z-50 flex h-12 items-center justify-between px-8 pt-3">
          <span className="text-sm font-semibold text-foreground">9:41</span>
          <div className="absolute left-1/2 top-2 h-8 w-28 -translate-x-1/2 rounded-full bg-foreground" />
          <div className="flex items-center gap-1">
            <SignalIcon className="h-4 w-4 text-foreground" />
            <WifiIcon className="h-4 w-4 text-foreground" />
            <BatteryIcon className="h-5 w-5 text-foreground" />
          </div>
        </div>
        {/* Main content with safe area */}
        <div className="flex h-full flex-col pt-12 pb-8">
          {children}
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 h-1 w-32 -translate-x-1/2 rounded-full bg-foreground/20" />
      </div>
    </div>
  )
}

function SignalIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="2" y="14" width="3" height="8" rx="1" />
      <rect x="7" y="10" width="3" height="12" rx="1" />
      <rect x="12" y="6" width="3" height="16" rx="1" />
      <rect x="17" y="2" width="3" height="20" rx="1" />
    </svg>
  )
}

function WifiIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0-4c2.2 0 4.2.9 5.7 2.3l-1.4 1.4c-1.1-1.1-2.6-1.7-4.3-1.7s-3.2.6-4.3 1.7l-1.4-1.4C7.8 14.9 9.8 14 12 14zm0-4c3.3 0 6.3 1.3 8.5 3.5l-1.4 1.4C17.1 12.9 14.7 12 12 12s-5.1.9-7.1 2.9l-1.4-1.4C5.7 11.3 8.7 10 12 10zm0-4c4.4 0 8.4 1.8 11.3 4.7l-1.4 1.4C19.3 9.5 15.8 8 12 8s-7.3 1.5-9.9 4.1l-1.4-1.4C3.6 7.8 7.6 6 12 6z" />
    </svg>
  )
}

function BatteryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="2" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <rect x="4" y="9" width="14" height="6" rx="1" />
      <rect x="20" y="10" width="2" height="4" rx="0.5" />
    </svg>
  )
}
