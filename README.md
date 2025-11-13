# RDS RLS Drizzle Demo

PostgreSQL の Row Level Security (RLS) を Drizzle ORM で検証するプロジェクト

## セットアップ

1. PostgreSQL を起動（Docker）

```bash
cd postgres
docker-compose up -d
cd ..
```

2. 依存関係のインストール

```bash
pnpm install
```

3. 環境変数の設定

```bash
cp .env.example .env
# デフォルトでapp_userでの接続設定済み
```

## 実行

各種 RLS パターンのテスト:

```bash
# 基本的なRLSテスト
pnpm dev

# WHERE句を使ったRLSテスト
pnpm dev:with-where

# SET LOCALを使ったRLSテスト
pnpm dev:set-local

# セッション変数なしのテスト
pnpm test:no-session

# Drizzle Studio起動
pnpm db:studio
```

## 構成

- `postgres/init.sql` - PostgreSQL 初期化スクリプト（テーブル作成、RLS 設定、テストデータ）
- `src/db/schema.ts` - Drizzle スキーマ定義
- `src/db/client.ts` - データベース接続設定
- `src/index.ts` - 基本的な RLS 検証
- `src/index-with-where.ts` - WHERE 句を使った RLS 検証
- `src/index-set-local.ts` - SET LOCAL を使った RLS 検証
