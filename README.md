# ZOvel

作家「ぞ」の小説作品を紹介し、各小説投稿サイトへ読者を案内するWebサイトです。
サイト名は **ZO（ぞ）＋ Novel** に由来します。小説本文は掲載しません。

- 公開URL: https://zonarouzo.github.io/
- メイン連載: 『人魚と姫』（多数のスピンオフあり）
- その他: 『人魚と姫』と関係のない中編・短編

## しくみ（概要）

- `data/` の JSON（管理データ）から、`scripts/build.mjs` が全ページの静的HTMLを `_site/` に生成します。
- 外部ライブラリ・データベース・バックエンドは使用しません（Node.js のみ）。
- 各ページは固有URLを持つ普通のHTMLなので、直接アクセス・再読み込み・戻る/進むがそのまま動作します。
- OGP・Xカードのタグはビルド時に静的HTMLへ出力します。
- サイト内リンクはすべて相対パスで出力するため、リポジトリ名付きURL（`/repo/`）でも動作します。
- `main` に push すると GitHub Actions が検証 → ビルド → GitHub Pages 公開を行います。

## よく使うコマンド

```bash
npm run validate   # 管理データの検証のみ
npm run build      # 検証 + _site/ へビルド（エラーがあれば中止）
npm run preview    # _site/ を http://localhost:8000/ で表示
```

リポジトリ名付きURLでの確認:

```bash
SITE_URL=http://localhost:8000/zovel/ npm run build && BASE=/zovel/ npm run preview
```

## ディレクトリ構成

```
data/                 管理データ（作品情報・掲載順など）← 通常の更新はここだけ
  site.json           サイト共通設定・投稿サイト定義・About
  mermaid.json        『人魚と姫』シリーズページの設定（ロゴ・メインビジュアル等）
  works.json          全作品の情報（作品IDで管理）
  layout.json         掲載順・グループ構成（おすすめ・スピンオフ・その他の小説）
static/               そのまま公開されるファイル
  assets/css/style.css  スタイル（配色・フォントはCSS変数）
  images/covers/      表紙画像
  images/cards/       リンクカード用画像
  images/mermaid/     『人魚と姫』ロゴ・メインビジュアル
  images/ogp/         OGP画像（default.jpg はロゴ入りの共通画像）
  images/site/        サイトロゴ（Web用に縮小済み）・アイコン・作者アイコン
  favicon.png / apple-touch-icon.png  ファビコン（正方形ロゴから生成）
design/logo/          ロゴの原本（公開されない。縮小版を作り直すときに使用）
scripts/
  build.mjs           ビルド
  validate.mjs        データ検証
  preview.mjs         ローカル確認用サーバー
  lib/data.mjs        データ読み込み
  lib/validate.mjs    検証ルール
  lib/components.mjs  共通部品（ヘッダー・フッター・作品カード・リンクカード等）
  lib/pages.mjs       各ページの組み立て
docs/                 設計・運用ドキュメント
.github/workflows/deploy.yml  GitHub Pages へのデプロイ
CLAUDE.md             Claude Code 向けの運用ルール
```

## ドキュメント

| ファイル | 内容 |
|---|---|
| [docs/architecture.md](docs/architecture.md) | サイトの目的・基本設計・ページ構成・URL・デザイン方針・未実装機能 |
| [docs/data.md](docs/data.md) | 作品データ・掲載順データの仕様 |
| [docs/howto.md](docs/howto.md) | 作品の追加/変更、掲載順・グループ、投稿サイトリンク、画像、OGPの管理手順 |
| [docs/deploy.md](docs/deploy.md) | GitHub Pages への公開方法 |
| [docs/timeline-plan.md](docs/timeline-plan.md) | 年表の将来的な実装方針 |
| [docs/content-policy.md](docs/content-policy.md) | 公開コンテンツに関する注意事項 |
