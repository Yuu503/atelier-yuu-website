# リポジトリ共通ルール

> 作成日: 2026-11-28
> 更新日: 2026-11-29
> 作成者: Codex

このファイルは、本リポジトリで作業する人間と AI エージェントに適用します。利用者の明示的な指示、`D:/yuu-hub/AGENTS.md` の共通運用規約、公開範囲と秘密情報の取り扱いを守ってください。

## 言語と文書

- 文書、Pull Request、コミットメッセージは、原則として日本語で記述します。コード識別子やAPI名は翻訳しません。
- 一般のMarkdown文書は、H1の直後に作成日・更新日・作成者を引用行で記載します。日付はJSTの `YYYY-MM-DD` 形式です。
- 既存文書を更新したときは更新日を更新し、作成者に `Codex` がない場合は末尾へ追加します。
- Activity Logの月次Markdownには日別の活動データのみを記載し、この一般メタデータ規約は適用しません。記録方法は [Activity Log の記録・更新規約](docs/activity-log-guidelines.md) に従います。
- 内容、経歴、活動、日付を推測で補わず、個人として公開できる情報だけを扱います。

## コンテンツ索引と保存先

| 内容 | 保存先 |
| --- | --- |
| サイトの短い紹介 | `docs/overview.md` |
| サイト案内 | `docs/site-guide.md` |
| ブランドカラーとテーマ配色 | `docs/brand-colors.md` |
| 詳細プロフィール | `docs/about.md` |
| 大切にする考え方 | `docs/philosophy.md` |
| 開発・運用の方法論 | `docs/methodology.md`、`docs/task-management.md` |
| 調査・技術検証 | `docs/research.md`、`docs/task-management-validation.md` |
| 公開サイトの技術・活動環境 | `docs/environment.md` |
| Activity Logの説明ページ | `docs/activity-log.md` |
| Activity Logの記録・更新ルール | `docs/activity-log-guidelines.md` |
| Activity Log更新依頼のIssue登録契約 | `docs/activity-log-issue-registration.md`、`.github/ISSUE_TEMPLATE/activity-log.yml` |
| 月別の活動記録（正本） | `docs/activity-log/YYYY/YYYY-MM.md` |
| プライバシー・Cookie・利用条件・権利・運営・連絡先 | `docs/privacy-policy.md`、`docs/cookie-policy.md`、`docs/terms-of-use.md`、`docs/copyright-license.md`、`docs/site-policy.md`、`docs/contact.md` |
| AI向け文書索引 | `AI-INDEX.md` |
| Activity Log の GitHub Actions 自動実行 | `.github/workflows/activity-log-automation.yml`、`scripts/activity-log-task-automation.mjs` |
| Docusaurusの設定・画面部品・スタイル | `docusaurus.config.ts`、`sidebars.ts`、`src/` |
| 月別記録の検証・Recent Activity等の生成 | `scripts/` と `src/generated/` |

新しい文書は既存の内容に近い場所へ追加し、索引に新しい種類の保存先が生じた場合はこの表を更新します。活動の正本を別ファイルへ手入力で複製しません。

## 変更と確認

- Docusaurusのページ構成は `docusaurus.config.ts` と `sidebars.ts` を確認して変更します。
- Activity Logを変更する際は専用規約の検証手順に従います。既存活動を無断で書き換えたり、依頼対象期間外の活動を追加したりしません。
- Activity Log の自動実行を変更する際は、Validator・Task Handler・Issue登録仕様との整合、最小権限、App tokenによるイベント連鎖、PR差分許可リスト、Pages公開確認を検証します。Issue本文をshellへ展開せず、失敗時にIssueをcloseしません。
- 依存関係を更新する前に、`package.json` の `overrides` が依存グラフや脆弱性修正に与える影響を再評価します。必要な場合はロックファイルも更新し、ビルドと型チェックを確認します。
- Docs全体へ影響するCSSを避け、特定ページの表示調整はページ専用クラスなどで範囲を限定します。

