import type { ItemData } from "@/components/item-card"
import type { ChatRoom } from "@/components/screens/chat-list-screen"

export const mockGiveItems: ItemData[] = [
  {
    id: "1",
    title: "IKEAデスク（白・120cm）",
    category: "家具",
    condition: "使用感あり",
    location: "学生会館",
    status: "公開中",
    imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop",
    description: "2年間使用したIKEAのデスクです。多少の傷がありますが、まだまだ使えます。サイズは120cm×60cmです。",
    createdAt: "2024-01-15",
    user: { name: "田中 花子", department: "文学部 日本文学科" },
  },
  {
    id: "2",
    title: "プログラミング入門 第3版",
    category: "書籍",
    condition: "新品同様",
    location: "図書館前",
    status: "交渉中",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
    description: "授業で使用した教科書です。書き込みはありません。",
    createdAt: "2024-01-14",
    user: { name: "佐藤 一郎", department: "工学部 情報工学科" },
  },
  {
    id: "3",
    title: "電子レンジ シャープ RE-F18A",
    category: "家電",
    condition: "使用感あり",
    location: "正門前",
    status: "完了",
    imageUrl: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400&h=400&fit=crop",
    description: "一人暮らし用に使っていた電子レンジです。問題なく動作します。",
    createdAt: "2024-01-10",
    user: { name: "鈴木 美咲", department: "経済学部 経済学科" },
  },
  {
    id: "4",
    title: "冬用ジャケット Lサイズ",
    category: "衣類",
    condition: "新品同様",
    location: "食堂横",
    status: "公開中",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    description: "サイズが合わなかったため出品します。タグ付きの新品です。",
    createdAt: "2024-01-13",
    user: { name: "山本 健太", department: "理学部 物理学科" },
  },
]

export const mockWantItems: ItemData[] = [
  {
    id: "w1",
    title: "テニスラケット",
    category: "スポーツ",
    condition: "使用感あり",
    location: "正門前",
    status: "公開中",
    imageUrl: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&h=400&fit=crop",
    purpose: "テニスサークルに入ったのですが、ラケットを持っていません。中古で構いませんので、譲っていただける方を探しています。",
    createdAt: "2024-01-15",
    user: { name: "高橋 愛", department: "教育学部 体育学科" },
  },
  {
    id: "w2",
    title: "統計学の教科書",
    category: "書籍",
    condition: "使用感あり",
    location: "図書館前",
    status: "交渉中",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=400&fit=crop",
    purpose: "来学期から統計学の授業が始まるのですが、教科書が高くて困っています。古いエディションでも構いません。",
    createdAt: "2024-01-14",
    user: { name: "小林 裕太", department: "経済学部 経営学科" },
  },
]

export const mockChats: ChatRoom[] = [
  {
    id: "c1",
    otherUser: { name: "田中 花子" },
    item: {
      id: "1",
      title: "IKEAデスク（白・120cm）",
      imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop",
    },
    lastMessage: "明日の15時に学生会館前でいかがですか？",
    lastMessageTime: "14:40",
    unreadCount: 2,
    status: "交渉中",
  },
  {
    id: "c2",
    otherUser: { name: "佐藤 一郎" },
    item: {
      id: "2",
      title: "プログラミング入門 第3版",
      imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
    },
    lastMessage: "お譲りいただきありがとうございました！",
    lastMessageTime: "昨日",
    unreadCount: 0,
    status: "完了",
  },
]
