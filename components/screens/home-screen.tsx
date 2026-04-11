"use client"

import { useState } from "react"
import { SearchBar } from "@/components/search-bar"
import { FilterChip, FilterChipGroup } from "@/components/filter-chip"
import { ItemCard, type ItemData } from "@/components/item-card"
import { EmptyState } from "@/components/empty-state"

interface HomeScreenProps {
  type: "give" | "want"
  items: ItemData[]
  onItemClick: (item: ItemData) => void
}

const categories = ["すべて", "家具", "書籍", "家電", "衣類", "スポーツ", "その他"]
const conditions = ["すべて", "新品同様", "使用感あり", "ジャンク"]

export function HomeScreen({ type, items, onItemClick }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null)

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || selectedCategory === "すべて" || item.category === selectedCategory
    const matchesCondition = !selectedCondition || selectedCondition === "すべて" || item.condition === selectedCondition
    return matchesSearch && matchesCategory && matchesCondition
  })

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-background">
      {/* Header */}
      <div className="shrink-0 bg-card px-4 pb-3 pt-4 shadow-sm lg:px-6">
        <h1 className="mb-3 text-lg font-bold text-foreground lg:text-xl">
          {type === "give" ? "譲ります" : "探しています"}
        </h1>

        <div className="mx-auto max-w-2xl">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="キーワードで検索"
          />

          <FilterChipGroup className="mt-3">
            <FilterChip
              label={selectedCategory || "カテゴリ"}
              hasValue={!!selectedCategory && selectedCategory !== "すべて"}
              onSelect={() => setSelectedCategory(categories[1])}
              onClear={() => setSelectedCategory(null)}
            />
            <FilterChip
              label={selectedCondition || "状態"}
              hasValue={!!selectedCondition && selectedCondition !== "すべて"}
              onSelect={() => setSelectedCondition(conditions[1])}
              onClear={() => setSelectedCondition(null)}
            />
          </FilterChipGroup>
        </div>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 lg:px-6">
        {filteredItems.length > 0 ? (
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {filteredItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  type={type}
                  onClick={() => onItemClick(item)}
                />
              ))}
            </div>
          </div>
        ) : (
          <EmptyState
            type={searchQuery || selectedCategory || selectedCondition ? "no-search" : "no-items"}
          />
        )}
      </div>
    </div>
  )
}
