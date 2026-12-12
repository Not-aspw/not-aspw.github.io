# 年表の将来的な実装方針

現在、年表ページ（`/mermaid/timeline/`）は「後日公開」の表示のみです。年表用のデータ構造は未確定です。

## 前提となる設計（実装済み）

- すべての作品は変更されない作品ID（`works.json` の `id`）を持つ。年表データは作品IDで作品を参照する。
- 一覧の掲載順（`layout.json`）と、作中の時系列順は**別々に管理する**。年表は独立したデータファイルにする。

## 想定する扱う情報

- 本編の章・話数、本編の出来事
- スピンオフの作中時系列と本編との関連箇所
- 時系列上の期間（点ではなく幅を持つ場合）
- 時系列が不明な作品
- ネタバレに関する情報（ネタバレ段階）
- 作者推奨の読書順

## データ構造の案（未確定・実装時に作者と相談）

```json
// data/timeline.json（案）
{
  "eras": [
    {
      "id": "era-01",
      "label": "時代・時期の名称",
      "entries": [
        { "type": "main", "label": "本編 第1章", "workId": "mermaid-main", "spoilerLevel": 0 },
        { "type": "event", "label": "本編の出来事", "spoilerLevel": 1 },
        { "type": "work", "workId": "spinoff-xxx", "period": "第1章〜第2章の間", "relatedMain": "第1章" }
      ]
    }
  ],
  "unknown": ["時系列不明の作品ID"],
  "readingOrder": ["作者推奨の読書順の作品ID"]
}
```

## 実装時の作業

1. `data/timeline.json` を追加し、`scripts/lib/data.mjs` で読み込む。
2. `scripts/lib/validate.mjs` に作品ID参照のチェックを追加する。
3. `scripts/lib/pages.mjs` の `timelinePage` を年表表示に差し替える（シリーズヘッダー・サブナビは共通のまま）。
4. サブナビの「後日公開」表記を外す（`components.mjs` の `SUB_NAV`）。
5. ネタバレ表示の方式（折りたたみ等）を作者と決める。
6. ドキュメント（本ファイル、data.md、architecture.md）を更新する。
