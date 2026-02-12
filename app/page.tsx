"use client"

import { useState, useEffect } from "react"
import { MobileShell } from "@/components/mobile-shell"
import { TabBar, type TabId } from "@/components/tab-bar"
import { SplashScreen } from "@/components/screens/splash-screen"
import { LoginScreen } from "@/components/screens/login-screen"
import { TermsScreen } from "@/components/screens/terms-screen"
import { HomeScreen } from "@/components/screens/home-screen"
import { PostScreen } from "@/components/screens/post-screen"
import { DetailScreen } from "@/components/screens/detail-screen"
import { ChatListScreen, type ChatRoom } from "@/components/screens/chat-list-screen"
import { ChatRoomScreen } from "@/components/screens/chat-room-screen"
import { ProfileScreen } from "@/components/screens/profile-screen"
import type { ItemData } from "@/components/item-card"

type Screen =
  | "splash"
  | "login"
  | "terms"
  | "home"
  | "post"
  | "detail"
  | "chatList"
  | "chatRoom"
  | "profile"

// Mock data
const mockGiveItems: ItemData[] = [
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
    user: {
      name: "田中 花子",
      department: "文学部 日本文学科",
    },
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
    user: {
      name: "佐藤 一郎",
      department: "工学部 情報工学科",
    },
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
    user: {
      name: "鈴木 美咲",
      department: "経済学部 経済学科",
    },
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
    user: {
      name: "山本 健太",
      department: "理学部 物理学科",
    },
  },
]

const mockWantItems: ItemData[] = [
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
    user: {
      name: "高橋 愛",
      department: "教育学部 体育学科",
    },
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
    user: {
      name: "小林 裕太",
      department: "経済学部 経営学科",
    },
  },
]

const mockChats: ChatRoom[] = [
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

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash")
  const [activeTab, setActiveTab] = useState<TabId>("give")
  const [selectedItem, setSelectedItem] = useState<ItemData | null>(null)
  const [selectedChat, setSelectedChat] = useState<ChatRoom | null>(null)

  // Simulate splash screen
  useEffect(() => {
    if (currentScreen === "splash") {
      const timer = setTimeout(() => {
        setCurrentScreen("login")
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  const handleLogin = () => {
    setCurrentScreen("terms")
  }

  const handleAgreeTerms = () => {
    setCurrentScreen("home")
  }

  const handleDisagreeTerms = () => {
    setCurrentScreen("login")
  }

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab)
    if (tab === "post") {
      setCurrentScreen("post")
    } else if (tab === "chat") {
      setCurrentScreen("chatList")
    } else if (tab === "profile") {
      setCurrentScreen("profile")
    } else {
      setCurrentScreen("home")
    }
  }

  const handleItemClick = (item: ItemData) => {
    setSelectedItem(item)
    setCurrentScreen("detail")
  }

  const handleChatClick = (chat: ChatRoom) => {
    setSelectedChat(chat)
    setCurrentScreen("chatRoom")
  }

  const handleLogout = () => {
    setCurrentScreen("login")
    setActiveTab("give")
  }

  const handleBack = () => {
    if (currentScreen === "detail") {
      setCurrentScreen("home")
      setSelectedItem(null)
    } else if (currentScreen === "chatRoom") {
      setCurrentScreen("chatList")
      setSelectedChat(null)
    } else if (currentScreen === "post") {
      setCurrentScreen("home")
      setActiveTab("give")
    }
  }

  const totalUnread = mockChats.filter((c) => c.status === "交渉中").reduce((sum, c) => sum + c.unreadCount, 0)

  const renderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <SplashScreen />
      case "login":
        return <LoginScreen onLogin={handleLogin} />
      case "terms":
        return <TermsScreen onAgree={handleAgreeTerms} onDisagree={handleDisagreeTerms} />
      case "home":
        return (
          <HomeScreen
            type={activeTab as "give" | "want"}
            items={activeTab === "give" ? mockGiveItems : mockWantItems}
            onItemClick={handleItemClick}
          />
        )
      case "post":
        return (
          <PostScreen
            onBack={handleBack}
            onPost={(data) => {
              console.log("[v0] Post data:", data)
              handleBack()
            }}
          />
        )
      case "detail":
        return selectedItem ? (
          <DetailScreen
            item={selectedItem}
            type={activeTab === "want" ? "want" : "give"}
            onBack={handleBack}
            onContact={() => {
              setCurrentScreen("chatList")
              setActiveTab("chat")
            }}
          />
        ) : null
      case "chatList":
        return <ChatListScreen chats={mockChats} onChatClick={handleChatClick} />
      case "chatRoom":
        return selectedChat ? (
          <ChatRoomScreen chat={selectedChat} onBack={handleBack} />
        ) : null
      case "profile":
        return <ProfileScreen onLogout={handleLogout} />
      default:
        return null
    }
  }

  const showTabBar = ["home", "chatList", "profile"].includes(currentScreen)

  return (
    <MobileShell>
      {renderScreen()}
      {showTabBar && (
        <TabBar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          unreadCount={totalUnread}
        />
      )}
    </MobileShell>
  )
}
