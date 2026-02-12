"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, X, MapPin, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

interface PostScreenProps {
  onBack: () => void
  onPost: (data: PostData) => void
}

interface PostData {
  type: "give" | "want"
  images: string[]
  category: string
  condition: string
  location: string
  description: string
}

const categories = ["家具", "書籍", "家電", "衣類", "スポーツ", "その他"]
const conditions = ["新品同様", "使用感あり", "ジャンク"]
const locations = ["正門前", "学生会館", "図書館前", "食堂横", "研究棟ロビー"]

export function PostScreen({ onBack, onPost }: PostScreenProps) {
  const [postType, setPostType] = useState<"give" | "want">("give")
  const [images, setImages] = useState<string[]>([])
  const [category, setCategory] = useState("")
  const [condition, setCondition] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")

  const isValid = category && condition && location && description.length > 0

  const addImage = () => {
    if (images.length < 5) {
      // Placeholder for image picker
      setImages([...images, `/placeholder.svg?height=200&width=200&text=写真${images.length + 1}`])
    }
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handlePost = () => {
    if (isValid) {
      onPost({
        type: postType,
        images,
        category,
        condition,
        location,
        description,
      })
    }
  }

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Header */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-2">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
          aria-label="戻る"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <h1 className="text-base font-semibold text-foreground">新規投稿</h1>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {/* Type Selector */}
        <Tabs value={postType} onValueChange={(v) => setPostType(v as "give" | "want")} className="mb-6">
          <TabsList className="w-full">
            <TabsTrigger value="give" className="flex-1">譲ります</TabsTrigger>
            <TabsTrigger value="want" className="flex-1">探しています</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Image Grid */}
        <div className="mb-6">
          <Label className="mb-2 block text-sm font-medium text-foreground">
            写真（最大5枚）
          </Label>
          <div className="grid grid-cols-5 gap-2">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                <img src={img || "/placeholder.svg"} alt={`写真${index + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground/80 text-background"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {images.length < 5 && (
              <button
                type="button"
                onClick={addImage}
                className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/50 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Plus className="h-6 w-6" />
              </button>
            )}
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block text-sm font-medium text-foreground">カテゴリ</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="選択してください" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block text-sm font-medium text-foreground">
              {postType === "give" ? "状態" : "希望する状態"}
            </Label>
            <Select value={condition} onValueChange={setCondition}>
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="選択してください" />
              </SelectTrigger>
              <SelectContent>
                {conditions.map((cond) => (
                  <SelectItem key={cond} value={cond}>{cond}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block text-sm font-medium text-foreground">
              受け渡し希望場所
            </Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="選択してください" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    <span className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {loc}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block text-sm font-medium text-foreground">
              {postType === "give" ? "備考" : "用途・熱意"}
            </Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={postType === "give" ? "商品の説明を入力..." : "どのように使いたいか、なぜ必要かを入力..."}
              className="min-h-[120px] rounded-xl resize-none"
            />
          </div>
        </div>
      </div>

      {/* Post Button */}
      <div className="shrink-0 border-t border-border bg-card px-5 py-4">
        <Button
          onClick={handlePost}
          disabled={!isValid}
          className={cn(
            "h-14 w-full rounded-2xl text-base font-semibold transition-all",
            isValid && "shadow-lg shadow-primary/20"
          )}
        >
          投稿する
        </Button>
      </div>
    </div>
  )
}
