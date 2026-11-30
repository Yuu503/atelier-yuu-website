# リポジトリ共通ルール

> 作成日: 2026-11-28
> 更新日: 2026-11-30
> 作成者: Codex

このファイルは、本リポジトリで作業する人間と AI エージェントに適用します。利用者の明示的な指示、`D:/yuu-hub/AGENTS.md` の共通運用規約、公開範囲と秘密情報の取り扱いを守ってください。

## 言語と文書

- 文書、Pull Request、コミットメッセージは、原則として日本語で記述します。コード識別子やAPI名は翻訳しません。
- 一般のMarkdown文書は、H1の直後に作成日・更新日・作成者を引用行で記載します。日付はJSTの `YYYY-MM-DD` 形式です。
- 既存文書を更新したときは更新日を更新し、作成者に `Codex` がない場合は末尾へ追加します。
- Activity Logの月次Markdownには日別の活動データのみを記載し、この一般メタデータ規約は適用しません。記録方法は [Activity Log の記録・更新規約](docs/activity-log-guidelines.md) に従います。
- 内容、経歴、活動、日付を推測で補わず、個人として公開できる情報だけを扱います。

## 文書と公開コンテンツの保存先

このリポジトリは公開リポジトリです。`docs/` と `content/` のどちらにも機密情報、認証情報、個人として公開できない情報を置きません。

| フォルダー | 用途 | Docusaurus |
| --- | --- | --- |
| `docs/` | 設計書、実装仕様、開発規約、運用手順書 | 生成対象外 |
| `content/` | Webサイト掲載用のMarkdown/MDX | `routeBasePath: 'docs'` で公開 |

公開ページのURLは `content/` 内のファイル配置で管理し、公開URLは `/docs/...` を維持します。Activity Log の月次正本は `content/activity-log/YYYY/YYYY-MM.md`、運用文書は `docs/` に置きます。`docs/activity-log-issue-registration.md` はAI向け登録手順書の固定パスです。

公開ページやActivity Logの文書を追加・移動・改名した場合は、配置だけでなく、Docusaurusのルート、サイドバー、編集リンク、ページ内リンク、Issue Form、Validator、Handler、自動化Actions、生成スクリプト、テスト、公開確認URLを確認します。物理パス `content/...` と公開URL `/docs/...` を区別し、移動後に `npm test` と `npm run build` を実行して生成ルートと旧URLリダイレクトを確認します。運用文書は生成対象へ追加しません。

### 保存先索引

| 内容 | 保存先 |
| --- | --- |
| サイト紹介・案内 | `content/overview.md`、`content/site-guide.md` |
| ブランドカラーとテーマ配色 | `content/brand-colors.md`（Webデザインの公開ガイド） |
| プロフィール・考え方 | `content/about.md`、`content/philosophy.md` |
| 方法論・タスク管理 | `content/methodology.md`、`content/task-management.md` |
| 調査・技術検証 | `content/research.md`、`content/task-management-validation.md` |
| 公開サイトの技術・活動環境 | `content/environment.md` |
| Activity Logの説明と月別正本 | `content/activity-log.md`、`content/activity-log/YYYY/YYYY-MM.md` |
| Activity Logの記録規約・Issue登録・Validator・Handler | `docs/activity-log-guidelines.md`、`docs/activity-log-issue-registration.md`、`docs/activity-log-issue-validator.md`、`docs/activity-log-task-handler.md` |
| プライバシー・Cookie・利用条件・権利・運営・連絡先 | `content/privacy-policy.md`、`content/cookie-policy.md`、`content/terms-of-use.md`、`content/copyright-license.md`、`content/site-policy.md`、`content/contact.md` |
| Activity Log更新依頼のIssue Form | `.github/ISSUE_TEMPLATE/activity-log.yml` |
| AI向け文書索引 | `AI-INDEX.md` |
| Activity Log の GitHub Actions 自動実行 | `.github/workflows/activity-log-automation.yml`、`scripts/activity-log-task-automation.mjs` |
| Docusaurusの設定・画面部品・スタイル | `docusaurus.config.ts`、`sidebars.ts`、`src/` |
| 月別記録の検証・Recent Activity等の生成 | `scripts/` と `src/generated/` |

新しい文書は既存の内容に近い場所へ追加し、索引に新しい種類の保存先が生じた場合はこの表を更新します。活動の正本を別ファイルへ手入力で複製しません。

## 変更と確認

- Docusaurusのページ構成は `docusaurus.config.ts` と `sidebars.ts` を確認して変更します。DocusaurusのDocs pluginは `content/` のみを `docs` ルートへ生成し、`docs/` の運用文書を取り込みません。
- Activity Logを変更する際は専用規約の検証手順に従います。既存活動を無断で書き換えたり、依頼対象期間外の活動を追加したりしません。
- Activity Log の自動実行を変更する際は、Validator・Task Handler・Issue登録仕様との整合、最小権限、App tokenによるイベント連鎖、PR差分許可リスト、Pages公開確認を検証します。Issue本文をshellへ展開せず、失敗時にIssueをcloseしません。
- 依存関係を更新する前に、`package.json` の `overrides` が依存グラフや脆弱性修正に与える影響を再評価します。必要な場合はロックファイルも更新し、ビルドと型チェックを確認します。
- Docs全体へ影響するCSSを避け、特定ページの表示調整はページ専用クラスなどで範囲を限定します。

