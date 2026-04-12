"use client"

import { useState } from "react"
import { SearchBar } from "@/components/search-bar"
import { FilterChip, FilterChipGroup } from "@/components/filter-chip"
import { ItemCard, type ItemData } from "@/components/item-card"
import { EmptyState } from "@/components/empty-state"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

interface HomeScreenProps {
  giveItems: ItemData[]
  wantItems: ItemData[]
  onItemClick: (item: ItemData, type: "give" | "want") => void
}

export function HomeScreen({ giveItems, wantItems, onItemClick }: HomeScreenProps) {
  const { t } = useI18n()
  const [activeTab, setActiveTab] = useState<"give" | "want">("give")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null)

  const categories = [t("cat.all"), t("cat.furniture"), t("cat.books"), t("cat.electronics"), t("cat.clothing"), t("cat.sports"), t("cat.other")]
  const conditions = [t("cond.all"), t("cond.likeNew"), t("cond.used"), t("cond.junk")]

  const items = activeTab === "give" ? giveItems : wantItems

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || selectedCategory === categories[0] || item.category === selectedCategory
    const matchesCondition = !selectedCondition || selectedCondition === conditions[0] || item.condition === selectedCondition
    return matchesSearch && matchesCategory && matchesCondition
  })

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-background">
      <div className="shrink-0 bg-card px-4 pb-3 pt-4 shadow-sm lg:px-6">
        <div className="mb-3 flex items-center gap-1">
          <button type="button" onClick={() => { setActiveTab("give"); setSearchQuery(""); setSelectedCategory(null); setSelectedCondition(null) }}
            className={cn("rounded-full px-4 py-1.5 text-sm font-semibold transition-colors", activeTab === "give" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>
            {t("home.listings")}
          </button>
          <button type="button" onClick={() => { setActiveTab("want"); setSearchQuery(""); setSelectedCategory(null); setSelectedCondition(null) }}
            className={cn("rounded-full px-4 py-1.5 text-sm font-medium transition-colors", activeTab === "want" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>
            {t("home.requests")}
          </button>
        </div>
        <div className="mx-auto max-w-2xl">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder={t("home.search")} />
          <FilterChipGroup className="mt-3">
            <FilterChip label={selectedCategory || t("home.category")} hasValue={!!selectedCategory && selectedCategory !== categories[0]} onSelect={() => setSelectedCategory(categories[1])} onClear={() => setSelectedCategory(null)} />
            <FilterChip label={selectedCondition || t("home.condition")} hasValue={!!selectedCondition && selectedCondition !== conditions[0]} onSelect={() => setSelectedCondition(conditions[1])} onClear={() => setSelectedCondition(null)} />
          </FilterChipGroup>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 lg:px-6">
        {filteredItems.length > 0 ? (
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} type={activeTab} onClick={() => onItemClick(item, activeTab)} />
              ))}
            </div>
          </div>
        ) : (
          <EmptyState type={searchQuery || selectedCategory || selectedCondition ? "no-search" : "no-items"} />
        )}
      </div>
    </div>
  )
}
