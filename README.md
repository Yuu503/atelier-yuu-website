# Atelier Yuu のウェブサイト

> 作成日: 2026-11-28
> 更新日: 2026-11-29
> 作成者: Codex

`https://atelier-yuu.dev/` で公開する個人サイトです。個人の考え方、方法、公開可能な活動を紹介し、自己紹介や学びの振り返りに活用します。サイトの公開範囲と各活動の分担は [`docs/site-policy.md`](docs/site-policy.md) に記載しています。

## 必要な環境

- Node.js 20 以降
- npm

## セットアップ

```bash
npm ci
```

## 開発サーバー

```bash
npm run start
```

ブラウザーで `http://localhost:3000` を開くと、開発中のサイトを確認できます。ファイルを変更すると、通常はブラウザーに自動反映されます。

## ビルド

```bash
npm run build
```

生成された静的ファイルは `build/` に出力されます。`main` への変更は GitHub Actions でビルドされ、GitHub Pages に公開されます。

## コンテンツとActivity Logの更新

- `docs/`: About、Philosophy、Methodology、Environment、運営方針など
- `docs/task-management.md`, `docs/task-management-validation.md`: タスク管理の考え方と定期実行の技術検証
- `docs/activity-log/YYYY/YYYY-MM.md`: Activity Logの月次正本。日別の記録と `**Tags:**` 行を編集します。
- `scripts/activity-log-data.mjs`, `scripts/prepare-activity-log.mjs`: 月次Markdownの読み込み・検証とトップページ用データの生成。

プロフィールや活動の事実を推測で追加せず、個人として公開可能な内容だけを掲載します。業務情報、顧客情報、機密情報、守秘義務の対象は掲載しません。

Activity Logの書式と追加・訂正方法は [`docs/activity-log.md`](docs/activity-log.md) を参照してください。活動のない日には見出しを追加せず、情報を取得できない場合は記録を作らず実行側へ報告します。

このリポジトリは MIT License で提供します。
