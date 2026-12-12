# GitHub Pages への公開

## 仕組み

- `.github/workflows/deploy.yml` が `main` への push で実行され、検証 → ビルド → GitHub Pages への公開を行います。
- `main` 以外のブランチ・プルリクエストでは検証とビルドのみ実行します（公開しません）。データにエラーがあると Actions が失敗するので、push 後に Actions の結果を確認してください。
- 公開URLは `actions/configure-pages` から取得して `SITE_URL` としてビルドに渡すため、OGP の絶対URLは常に実際の公開URLになります。

## 初回設定（実施済み）

リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にします。
この設定は 2026-12 の基盤構築時に API で設定済みです。もし公開されない場合は、上記の設定を確認してください。

## 公開URL

リポジトリ名が `zonarouzo.github.io` のため、ユーザーサイトとして https://zonarouzo.github.io/ で公開されます。
リポジトリ名を変更した場合（プロジェクトサイト `https://zonarouzo.github.io/リポジトリ名/` になる場合）も、
サイト内リンクは相対パスのため修正不要です。`data/site.json` の `siteUrl` だけ新しいURLに更新してください（ローカルビルド用）。

## 独自ドメインを使う場合（将来）

Settings → Pages → Custom domain で設定し、`data/site.json` の `siteUrl` を更新します。

## 手動で再公開する

GitHub の Actions タブ → 「Build and deploy」→ 「Run workflow」で main を指定して実行します。
