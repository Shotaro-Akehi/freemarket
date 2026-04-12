"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Locale = "ja" | "en"

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

const translations: Record<Locale, Record<string, string>> = {
  ja: {
    // App
    "app.name": "CampusShare",
    "app.subtitle": "学内限定 物品譲渡プラットフォーム",
    "app.description": "不用品を無料で譲り合える学内限定プラットフォーム",

    // Nav
    "nav.home": "ホーム",
    "nav.post": "出品",
    "nav.newPost": "新規出品",
    "nav.chat": "チャット",
    "nav.mypage": "マイページ",

    // Login
    "login.title": "ログイン",
    "login.email": "メールアドレス",
    "login.email.placeholder": "example@university.ac.jp",
    "login.password": "パスワード",
    "login.password.placeholder": "パスワードを入力",
    "login.submit": "ログイン",
    "login.submitting": "ログイン中...",
    "login.noAccount": "アカウントをお持ちでない方はこちら",
    "login.note.members": "学内メンバー限定のサービスです",
    "login.note.noMoney": "金銭授受・転売禁止",
    "login.error": "メールアドレスまたはパスワードが正しくありません",

    // Register
    "register.title": "新規登録",
    "register.subtitle": "CampusShareのアカウントを作成",
    "register.nickname": "ニックネーム",
    "register.nickname.note": "（他のユーザーに表示されます）",
    "register.nickname.placeholder": "表示名を入力",
    "register.privateSection": "以下は非公開（管理用）",
    "register.name": "氏名",
    "register.name.placeholder": "山田 太郎",
    "register.email": "メールアドレス",
    "register.department": "所属",
    "register.department.placeholder": "工学部 情報工学科",
    "register.password": "パスワード",
    "register.password.placeholder": "8文字以上",
    "register.confirmPassword": "パスワード（確認）",
    "register.confirmPassword.placeholder": "もう一度入力",
    "register.submit": "アカウント作成",
    "register.submitting": "登録中...",
    "register.hasAccount": "既にアカウントをお持ちの方はこちら",
    "register.error.passwordMismatch": "パスワードが一致しません",
    "register.error.passwordLength": "パスワードは8文字以上で入力してください",
    "register.error.emailExists": "このメールアドレスは既に登録されています",
    "register.error.generic": "登録に失敗しました",

    // Terms
    "terms.title": "利用規約への同意",
    "terms.subtitle": "以下の重要事項をご確認ください",
    "terms.agree": "同意して始める",
    "terms.disagree": "同意しない",
    "terms.noResale": "転売禁止",
    "terms.noResale.desc": "このアプリで受け取った物品をメルカリ・ヤフオク等で転売することは禁止です。発覚した場合、アカウント停止となります。",
    "terms.noMoney": "金銭授受禁止",
    "terms.noMoney.desc": "送料・お礼・謝礼など、いかなる名目でも金銭のやり取りは禁止です。完全無料での譲渡のみ許可されます。",
    "terms.noDumping": "不法投棄禁止",
    "terms.noDumping.desc": "受け取った物品の不法投棄は法律違反です。不要になった場合は適切な方法で処分してください。",

    // Home
    "home.listings": "出品一覧",
    "home.requests": "リクエスト",
    "home.search": "キーワードで検索",
    "home.category": "カテゴリ",
    "home.condition": "状態",

    // Categories
    "cat.all": "すべて",
    "cat.furniture": "家具",
    "cat.books": "書籍",
    "cat.electronics": "家電",
    "cat.clothing": "衣類",
    "cat.sports": "スポーツ",
    "cat.other": "その他",

    // Conditions
    "cond.all": "すべて",
    "cond.likeNew": "新品同様",
    "cond.used": "使用感あり",
    "cond.junk": "ジャンク",

    // Status
    "status.active": "公開中",
    "status.negotiating": "交渉中",
    "status.completed": "完了",

    // Post
    "post.title": "出品する",
    "post.titleRequest": "リクエストを投稿",
    "post.switchToRequest": "探しているものがある場合は「リクエスト投稿」へ",
    "post.switchToListing": "譲りたいものがある場合は「出品」へ",
    "post.itemName": "商品名",
    "post.itemName.placeholder": "例: IKEAデスク（白・120cm）",
    "post.wantName": "探しているもの",
    "post.wantName.placeholder": "例: テニスラケット",
    "post.photos": "写真（最大5枚）",
    "post.category": "カテゴリ",
    "post.selectPlaceholder": "選択してください",
    "post.condition": "状態",
    "post.conditionWant": "希望する状態",
    "post.location": "受け渡し希望場所",
    "post.location.placeholder": "場所を入力、または下から選択",
    "post.description": "商品の説明",
    "post.descriptionWant": "用途・探している理由",
    "post.description.placeholder": "商品の状態や特徴を入力...",
    "post.descriptionWant.placeholder": "どのように使いたいか、なぜ必要かを入力...",
    "post.submit": "出品する",
    "post.submitRequest": "リクエストを投稿する",

    // Detail
    "detail.description": "商品説明",
    "detail.purpose": "用途・熱意",
    "detail.noDescription": "説明文がありません。",
    "detail.location": "受け渡し場所",
    "detail.seller": "出品者",
    "detail.requester": "募集者",
    "detail.negotiatingNote": "現在1名と交渉中です",
    "detail.completedNote": "この取引は完了しました",
    "detail.contact": "問い合わせる",
    "detail.offer": "譲る（連絡する）",
    "detail.done": "完了済み",

    // Chat
    "chat.title": "チャット",
    "chat.active": "進行中",
    "chat.completed": "完了",
    "chat.input.placeholder": "メッセージを入力...",
    "chat.complete": "取引完了",
    "chat.completedNote": "この取引は完了しました",
    "chat.quick.today": "今日",
    "chat.quick.tomorrow": "明日",
    "chat.quick.weekend": "今週末",
    "chat.quick.location": "場所を共有",
    "chat.quick.today.msg": "今日の受け渡しは可能ですか？",
    "chat.quick.tomorrow.msg": "明日の受け渡しは可能ですか？",
    "chat.quick.weekend.msg": "今週末の受け渡しは可能ですか？",
    "chat.quick.location.msg": "学生会館前でいかがでしょうか？",
    "chat.read": "既読",

    // Profile
    "profile.title": "マイページ",
    "profile.publicName": "公開プロフィール名",
    "profile.stats.giving": "出品中",
    "profile.stats.wanting": "募集中",
    "profile.stats.completed": "完了",
    "profile.myItems": "マイアイテム",
    "profile.myListings": "出品した商品",
    "profile.myRequests": "募集した商品",
    "profile.history": "取引履歴",
    "profile.account": "アカウント情報（非公開）",
    "profile.account.name": "氏名",
    "profile.account.email": "メール",
    "profile.account.dept": "所属",
    "profile.other": "その他",
    "profile.terms": "利用規約",
    "profile.report": "通報・問い合わせ",
    "profile.logout": "ログアウト",
    "profile.language": "言語 / Language",

    // Empty states
    "empty.noItems": "投稿がありません",
    "empty.noItems.desc": "まだ投稿がありません。\n最初の投稿をしてみましょう！",
    "empty.noSearch": "検索結果がありません",
    "empty.noSearch.desc": "別のキーワードや\nフィルターを試してみてください",
    "empty.noChats": "チャットがありません",
    "empty.noChats.desc": "アイテムに問い合わせると\nここにチャットが表示されます",
    "empty.noData": "データがありません",
    "empty.noData.desc": "表示するデータがありません",

    // Locations
    "loc.mainGate": "正門前",
    "loc.studentHall": "学生会館",
    "loc.library": "図書館前",
    "loc.cafeteria": "食堂横",
    "loc.researchLobby": "研究棟ロビー",

    // Common
    "common.back": "戻る",
    "common.notFound": "見つかりません",
    "common.itemNotFound": "商品が見つかりません",
    "common.chatNotFound": "チャットが見つかりません",
  },

  en: {
    // App
    "app.name": "CampusShare",
    "app.subtitle": "Campus-only Item Sharing Platform",
    "app.description": "A free item sharing platform exclusively for campus members",

    // Nav
    "nav.home": "Home",
    "nav.post": "List",
    "nav.newPost": "New Listing",
    "nav.chat": "Chat",
    "nav.mypage": "My Page",

    // Login
    "login.title": "Log In",
    "login.email": "Email Address",
    "login.email.placeholder": "example@university.ac.jp",
    "login.password": "Password",
    "login.password.placeholder": "Enter your password",
    "login.submit": "Log In",
    "login.submitting": "Logging in...",
    "login.noAccount": "Don't have an account? Sign up here",
    "login.note.members": "This service is for campus members only",
    "login.note.noMoney": "No monetary exchange or resale",
    "login.error": "Incorrect email or password",

    // Register
    "register.title": "Sign Up",
    "register.subtitle": "Create your CampusShare account",
    "register.nickname": "Nickname",
    "register.nickname.note": " (visible to other users)",
    "register.nickname.placeholder": "Enter display name",
    "register.privateSection": "The following is private (admin use only)",
    "register.name": "Full Name",
    "register.name.placeholder": "Taro Yamada",
    "register.email": "Email Address",
    "register.department": "Department",
    "register.department.placeholder": "e.g. School of Engineering",
    "register.password": "Password",
    "register.password.placeholder": "8+ characters",
    "register.confirmPassword": "Confirm Password",
    "register.confirmPassword.placeholder": "Enter again",
    "register.submit": "Create Account",
    "register.submitting": "Creating...",
    "register.hasAccount": "Already have an account? Log in here",
    "register.error.passwordMismatch": "Passwords do not match",
    "register.error.passwordLength": "Password must be at least 8 characters",
    "register.error.emailExists": "This email is already registered",
    "register.error.generic": "Registration failed",

    // Terms
    "terms.title": "Terms of Use",
    "terms.subtitle": "Please review the following important rules",
    "terms.agree": "Agree & Start",
    "terms.disagree": "Disagree",
    "terms.noResale": "No Resale",
    "terms.noResale.desc": "Items received through this app must not be resold on platforms like Mercari or Yahoo Auctions. Violators will be suspended.",
    "terms.noMoney": "No Monetary Exchange",
    "terms.noMoney.desc": "No exchange of money is allowed under any name—shipping, tips, or thanks. Only completely free transfers are permitted.",
    "terms.noDumping": "No Illegal Dumping",
    "terms.noDumping.desc": "Illegally dumping received items is a legal violation. Please dispose of unwanted items properly.",

    // Home
    "home.listings": "Listings",
    "home.requests": "Requests",
    "home.search": "Search by keyword",
    "home.category": "Category",
    "home.condition": "Condition",

    // Categories
    "cat.all": "All",
    "cat.furniture": "Furniture",
    "cat.books": "Books",
    "cat.electronics": "Electronics",
    "cat.clothing": "Clothing",
    "cat.sports": "Sports",
    "cat.other": "Other",

    // Conditions
    "cond.all": "All",
    "cond.likeNew": "Like New",
    "cond.used": "Used",
    "cond.junk": "Junk",

    // Status
    "status.active": "Active",
    "status.negotiating": "In Talks",
    "status.completed": "Done",

    // Post
    "post.title": "New Listing",
    "post.titleRequest": "Post a Request",
    "post.switchToRequest": "Looking for something? Switch to Request",
    "post.switchToListing": "Have something to give? Switch to Listing",
    "post.itemName": "Item Name",
    "post.itemName.placeholder": "e.g. IKEA Desk (White, 120cm)",
    "post.wantName": "What you're looking for",
    "post.wantName.placeholder": "e.g. Tennis racket",
    "post.photos": "Photos (up to 5)",
    "post.category": "Category",
    "post.selectPlaceholder": "Select",
    "post.condition": "Condition",
    "post.conditionWant": "Preferred Condition",
    "post.location": "Preferred Handover Location",
    "post.location.placeholder": "Enter location or select below",
    "post.description": "Description",
    "post.descriptionWant": "Why you need it",
    "post.description.placeholder": "Describe the item's condition and features...",
    "post.descriptionWant.placeholder": "Explain how you'll use it and why you need it...",
    "post.submit": "Post Listing",
    "post.submitRequest": "Post Request",

    // Detail
    "detail.description": "Description",
    "detail.purpose": "Purpose",
    "detail.noDescription": "No description provided.",
    "detail.location": "Handover Location",
    "detail.seller": "Listed by",
    "detail.requester": "Requested by",
    "detail.negotiatingNote": "Currently in talks with 1 person",
    "detail.completedNote": "This transaction is complete",
    "detail.contact": "Contact",
    "detail.offer": "Offer to Give",
    "detail.done": "Completed",

    // Chat
    "chat.title": "Chat",
    "chat.active": "Active",
    "chat.completed": "Completed",
    "chat.input.placeholder": "Type a message...",
    "chat.complete": "Complete Transaction",
    "chat.completedNote": "This transaction is complete",
    "chat.quick.today": "Today",
    "chat.quick.tomorrow": "Tomorrow",
    "chat.quick.weekend": "Weekend",
    "chat.quick.location": "Share Location",
    "chat.quick.today.msg": "Is it possible to hand over today?",
    "chat.quick.tomorrow.msg": "Is it possible to hand over tomorrow?",
    "chat.quick.weekend.msg": "Is it possible to hand over this weekend?",
    "chat.quick.location.msg": "How about in front of the Student Hall?",
    "chat.read": "Read",

    // Profile
    "profile.title": "My Page",
    "profile.publicName": "Public display name",
    "profile.stats.giving": "Listing",
    "profile.stats.wanting": "Requesting",
    "profile.stats.completed": "Done",
    "profile.myItems": "My Items",
    "profile.myListings": "My Listings",
    "profile.myRequests": "My Requests",
    "profile.history": "Transaction History",
    "profile.account": "Account Info (Private)",
    "profile.account.name": "Name",
    "profile.account.email": "Email",
    "profile.account.dept": "Dept",
    "profile.other": "Other",
    "profile.terms": "Terms of Use",
    "profile.report": "Report / Contact",
    "profile.logout": "Log Out",
    "profile.language": "言語 / Language",

    // Empty states
    "empty.noItems": "No items yet",
    "empty.noItems.desc": "No items have been posted yet.\nBe the first to post!",
    "empty.noSearch": "No results found",
    "empty.noSearch.desc": "Try different keywords\nor filters",
    "empty.noChats": "No chats yet",
    "empty.noChats.desc": "Contact a seller to\nstart a conversation",
    "empty.noData": "No data",
    "empty.noData.desc": "Nothing to display",

    // Locations
    "loc.mainGate": "Main Gate",
    "loc.studentHall": "Student Hall",
    "loc.library": "Library",
    "loc.cafeteria": "Cafeteria",
    "loc.researchLobby": "Research Bldg Lobby",

    // Common
    "common.back": "Back",
    "common.notFound": "Not found",
    "common.itemNotFound": "Item not found",
    "common.chatNotFound": "Chat not found",
  },
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ja")

  useEffect(() => {
    const stored = localStorage.getItem("campusshare_locale") as Locale | null
    if (stored && (stored === "ja" || stored === "en")) {
      setLocaleState(stored)
    }
  }, [])

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem("campusshare_locale", newLocale)
  }

  const t = (key: string): string => {
    return translations[locale][key] || key
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
