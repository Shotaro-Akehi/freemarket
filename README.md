# freemarket

大学内で不用品を譲り合うフリーマーケット風 Web アプリです。

## 機能

- **ホーム** … 出品一覧の閲覧・検索・フィルター
- **出品** … アイテムの投稿
- **詳細** … 商品詳細・出品者情報
- **チャット** … 取引相手とのメッセージ
- **プロフィール** … 自分の出品・設定

## 技術スタック

- **フレームワーク**: [Next.js](https://nextjs.org/) 16
- **UI**: React 19, [Tailwind CSS](https://tailwindcss.com/) 4, [Radix UI](https://www.radix-ui.com/)
- **言語**: TypeScript

## セットアップ

### 必要環境

- [Node.js](https://nodejs.org/) 18.17 以上
- [pnpm](https://pnpm.io/)（推奨）

### インストールと起動

```bash
# 依存関係のインストール
pnpm install

# 開発サーバー起動（http://localhost:3000）
pnpm dev
```

### その他のコマンド

```bash
pnpm build   # 本番ビルド
pnpm start   # 本番サーバー起動
pnpm lint    # ESLint 実行
```

## プロジェクト構成

```
freemarket/
├── app/              # Next.js App Router（layout, page）
├── components/       # 画面・UI コンポーネント
│   ├── screens/     # 各画面（home, detail, chat など）
│   └── ui/          # 共通 UI パーツ
├── hooks/           # カスタムフック
├── lib/             # ユーティリティ
└── public/          # 静的ファイル
```

## ライセンス

Private
