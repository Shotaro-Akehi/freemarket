# CampusShare

学内限定の無料物品譲渡プラットフォーム / Campus-only Free Item Sharing Platform

## 概要 / Overview

CampusShareは、大学のキャンパス内で不用品を無料で譲り合うためのWebアプリケーションです。日本人学生と留学生が共存する環境を想定し、日本語・英語のバイリンガル対応をしています。

CampusShare is a web application for sharing unused items for free within a university campus. It supports both Japanese and English to serve campuses with a mix of Japanese and international students.

## 主な機能 / Features

- **出品 / Listings** — 不用品を写真付きで出品。カテゴリ・状態・受け渡し場所を指定可能
- **リクエスト / Requests** — 欲しいものをリクエストとして投稿
- **チャット / Chat** — 出品者と直接やり取り。クイックアクション（日時・場所の提案）付き
- **匿名ニックネーム / Anonymous Nicknames** — ユーザーはニックネームで表示。個人情報は管理用のみ
- **バイリンガル対応 / Bilingual i18n** — 日本語・英語の切り替えが可能（マイページから設定）
- **レスポンシブデザイン** — モバイル（ボトムタブ）とデスクトップ（サイドバー）の両対応

## 利用ルール / Rules

1. **転売禁止** — 受け取った物品の転売は禁止
2. **金銭授受禁止** — 完全無料での譲渡のみ
3. **不法投棄禁止** — 不要な場合は適切に処分

## 技術スタック / Tech Stack

| カテゴリ | 技術 |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| UI | React 19, [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| i18n | Custom lightweight context-based system (`lib/i18n.tsx`) |
| Auth | Custom context + localStorage (mock, ready for real API) |

## プロジェクト構成 / Project Structure

```
app/
├── layout.tsx              # Root layout (AuthProvider + I18nProvider)
├── login/page.tsx          # ログイン / Login
├── terms/page.tsx          # 利用規約同意 / Terms agreement
└── (main)/                 # 認証必須のルートグループ / Auth-required route group
    ├── layout.tsx          # Auth guard + AppShell (nav)
    ├── page.tsx            # ホーム / Home (listings & requests)
    ├── post/page.tsx       # 新規出品 / New listing
    ├── item/[id]/page.tsx  # 商品詳細 / Item detail
    ├── chat/page.tsx       # チャット一覧 / Chat list
    ├── chat/[id]/page.tsx  # チャットルーム / Chat room
    └── profile/page.tsx    # マイページ / My page

components/
├── app-shell.tsx           # レスポンシブナビ (sidebar + bottom tabs)
├── item-card.tsx           # 商品カード
├── chat-bubble.tsx         # チャットバブル
├── empty-state.tsx         # 空状態コンポーネント
├── filter-chip.tsx         # フィルターチップ
├── search-bar.tsx          # 検索バー
├── screens/                # 各画面のコンポーネント
│   ├── home-screen.tsx
│   ├── post-screen.tsx
│   ├── detail-screen.tsx
│   ├── login-screen.tsx
│   ├── register-screen.tsx
│   ├── terms-screen.tsx
│   ├── chat-list-screen.tsx
│   ├── chat-room-screen.tsx
│   └── profile-screen.tsx
└── ui/                     # shadcn/ui コンポーネント

lib/
├── auth-context.tsx        # 認証コンテキスト
├── i18n.tsx                # 多言語対応 (ja/en)
├── mock-data.ts            # モックデータ
└── utils.ts                # ユーティリティ
```

## セットアップ / Setup

```bash
# リポジトリをクローン / Clone the repository
git clone https://github.com/Shotaro-Akehi/freemarket.git
cd freemarket

# 依存関係をインストール / Install dependencies
npm install

# 開発サーバーを起動 / Start the dev server
npm run dev
```

http://localhost:3000 でアプリが起動します。

### テストアカウント / Test Account

| Email | Password |
|---|---|
| `taro@university.ac.jp` | `password123` |

## 開発メモ / Development Notes

- **認証**: 現在はモック実装（localStorage）。将来的に実際のバックエンドAPIに接続予定
- **データベース**: モックデータ（`lib/mock-data.ts`）を使用。バックエンド準備後に置き換え
- **i18n**: `lib/i18n.tsx` に全翻訳キーを管理。新しいテキストを追加する場合は `ja` と `en` の両方にキーを追加してください
- **ルーティング**: `(main)` ルートグループで認証ガードを実装。ログイン・規約画面はグループ外

## ライセンス / License

Private — For internal university use only.
