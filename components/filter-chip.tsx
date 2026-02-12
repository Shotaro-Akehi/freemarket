"use client"

import React from "react"

import { cn } from "@/lib/utils"
import { ChevronDown, X } from "lucide-react"

interface FilterChipProps {
  label: string
  selected?: boolean
  hasValue?: boolean
  onSelect?: () => void
  onClear?: () => void
}

export function FilterChip({
  label,
  selected,
  hasValue,
  onSelect,
  onClear,
}: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={hasValue ? onClear : onSelect}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors",
        selected || hasValue
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground shadow-sm"
      )}
    >
      <span>{label}</span>
      {hasValue ? (
        <X className="h-3.5 w-3.5" />
      ) : (
        <ChevronDown className="h-3.5 w-3.5" />
      )}
    </button>
  )
}

interface FilterChipGroupProps {
  children: React.ReactNode
  className?: string
}

export function FilterChipGroup({ children, className }: FilterChipGroupProps) {
  return (
    <div
      className={cn(
        "flex gap-2 overflow-x-auto pb-1 scrollbar-hide",
        className
      )}
    >
      {children}
    </div>
  )
}
