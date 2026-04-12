"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, X, MapPin, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

interface PostScreenProps {
  onBack: () => void
  onPost: (data: PostData) => void
}

interface PostData {
  type: "give" | "want"
  title: string
  images: string[]
  category: string
  condition: string
  location: string
  description: string
}

export function PostScreen({ onBack, onPost }: PostScreenProps) {
  const { t } = useI18n()
  const [postType, setPostType] = useState<"give" | "want">("give")
  const [title, setTitle] = useState("")
  const [images, setImages] = useState<string[]>([])
  const [category, setCategory] = useState("")
  const [condition, setCondition] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")

  const categories = [t("cat.furniture"), t("cat.books"), t("cat.electronics"), t("cat.clothing"), t("cat.sports"), t("cat.other")]
  const conditions = [t("cond.likeNew"), t("cond.used"), t("cond.junk")]
  const suggestedLocations = [t("loc.mainGate"), t("loc.studentHall"), t("loc.library"), t("loc.cafeteria"), t("loc.researchLobby")]

  const isGive = postType === "give"
  const isValid = title.trim() && category && condition && location.trim() && description.length > 0

  const addImage = () => {
    if (images.length < 5) setImages([...images, `/placeholder.svg?height=200&width=200&text=Photo${images.length + 1}`])
  }
  const removeImage = (index: number) => setImages(images.filter((_, i) => i !== index))

  return (
    <div className="flex flex-1 flex-col bg-background">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-2">
        <button type="button" onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted" aria-label={t("common.back")}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <h1 className="text-base font-semibold text-foreground">{isGive ? t("post.title") : t("post.titleRequest")}</h1>
        <div className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="mx-auto max-w-lg">
          <div className="mb-6 text-center">
            <button type="button" onClick={() => setPostType(isGive ? "want" : "give")} className="text-xs text-muted-foreground hover:text-primary hover:underline">
              {isGive ? t("post.switchToRequest") : t("post.switchToListing")}
            </button>
          </div>
          <div className="mb-6">
            <Label className="mb-2 block text-sm font-medium text-foreground">{isGive ? t("post.itemName") : t("post.wantName")}</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={isGive ? t("post.itemName.placeholder") : t("post.wantName.placeholder")} className="h-12 rounded-xl" />
          </div>
          <div className="mb-6">
            <Label className="mb-2 block text-sm font-medium text-foreground">{t("post.photos")}</Label>
            <div className="grid grid-cols-5 gap-2">
              {images.map((img, index) => (
                <div key={index} className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                  <img src={img || "/placeholder.svg"} alt={`Photo ${index + 1}`} className="h-full w-full object-cover" />
                  <button type="button" onClick={() => removeImage(index)} className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground/80 text-background"><X className="h-3 w-3" /></button>
                </div>
              ))}
              {images.length < 5 && (
                <button type="button" onClick={addImage} className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/50 text-muted-foreground transition-colors hover:border-primary hover:text-primary"><Plus className="h-6 w-6" /></button>
              )}
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block text-sm font-medium text-foreground">{t("post.category")}</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder={t("post.selectPlaceholder")} /></SelectTrigger>
                <SelectContent>{categories.map((cat) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block text-sm font-medium text-foreground">{isGive ? t("post.condition") : t("post.conditionWant")}</Label>
              <Select value={condition} onValueChange={setCondition}>
                <SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder={t("post.selectPlaceholder")} /></SelectTrigger>
                <SelectContent>{conditions.map((cond) => (<SelectItem key={cond} value={cond}>{cond}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block text-sm font-medium text-foreground">{t("post.location")}</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t("post.location.placeholder")} className="h-12 rounded-xl pl-10" />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {suggestedLocations.map((loc) => (
                  <button key={loc} type="button" onClick={() => setLocation(loc)} className={cn("rounded-full border px-3 py-1 text-xs transition-colors", location === loc ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground")}>{loc}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block text-sm font-medium text-foreground">{isGive ? t("post.description") : t("post.descriptionWant")}</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder={isGive ? t("post.description.placeholder") : t("post.descriptionWant.placeholder")} className="min-h-[120px] rounded-xl resize-none" />
            </div>
          </div>
        </div>
      </div>
      <div className="shrink-0 border-t border-border bg-card px-5 py-4">
        <div className="mx-auto max-w-lg">
          <Button onClick={() => { if (isValid) onPost({ type: postType, title: title.trim(), images, category, condition, location: location.trim(), description }) }} disabled={!isValid} className={cn("h-14 w-full rounded-2xl text-base font-semibold transition-all", isValid && "shadow-lg shadow-primary/20")}>
            {isGive ? t("post.submit") : t("post.submitRequest")}
          </Button>
        </div>
      </div>
    </div>
  )
}
