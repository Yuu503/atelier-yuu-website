# AI向けコンテンツ索引

> 作成日: 2026-11-29
> 更新日: 2026-11-30
> 作成者: Codex

この索引は、サイト文書の配置と役割を把握するための入口です。個別ページの内容・事実・公開範囲は各正本を確認してください。

| 役割 | 正本 | 注意点 |
| --- | --- | --- |
| サイト全体を短く紹介 | `docs/overview.md` | 各カテゴリから要点を編集して案内する独立ページ |
| 読者を目的別に案内 | `docs/site-guide.md` | ページ間の案内が必要な場合に更新 |
| ブランドカラーとテーマ配色 | `docs/brand-colors.md` | 基準色、役割色、ライト／ダークテーマの配色方針 |
| 詳細プロフィール | `docs/about.md` | 経歴・活動を推測で補わない |
| 思想・価値観 | `docs/philosophy.md` | 大切にする考え方の正本 |
| 方法論 | `docs/methodology.md`, `docs/task-management.md` | 前者は進め方、後者はタスク管理の考え方 |
| 調査・技術検証 | `docs/research.md`, `docs/task-management-validation.md` | 結果、報告、未検証の条件を区別 |
| サイト公開環境 | `docs/environment.md` | 公開設定で確認できたサイト情報 |
| 日々の活動記録 | `docs/activity-log/YYYY/YYYY-MM.md` | 月次Markdownが唯一の正本。形式は `docs/activity-log-guidelines.md`、Issue Formと入力契約の正本は `.github/ISSUE_TEMPLATE/activity-log.yml`。フォームの既定 Type `Operation` はAPI/CLIでの必須条件ではなく、指定不能なら省略して登録します。登録条件は `docs/activity-log-issue-registration.md`、Validatorの入出力と境界は `docs/activity-log-issue-validator.md`、検証済みタスクを月次Markdownへ反映する契約は `docs/activity-log-task-handler.md` を参照 |
| Activity Log 自動処理 | `.github/workflows/activity-log-automation.yml`, `scripts/activity-log-task-automation.mjs` | 信頼済み main から Issue を再取得し、Validator・Handler・App認証・PR・必須CI・Pages公開確認を行う。失敗時はIssueをcloseしない |
| 運営と利用条件 | `docs/privacy-policy.md`, `docs/cookie-policy.md`, `docs/terms-of-use.md`, `docs/copyright-license.md`, `docs/site-policy.md`, `docs/contact.md` | 実際の設定に基づき更新し、未承認の連絡先や利用許諾を作らない |

## 変更時の注意

- Markdown文書には、H1の直後に作成日・更新日・作成者をJSTで記載します。
- `docs/activity-log/`、`scripts/`、`src/generated/activity-log.ts`はActivity Logの正本・処理に関わります。専用の依頼なしにパス、形式、自動生成処理を変えません。
- Activity Log Task Handler は Validator 成功後に呼び、最新状態を再検証してから実行します。訂正根拠と変更判定基準が決まるまでは既存活動を変更しません。
- Activity Log の自動実行は専用 GitHub App installation token を使い、`GITHUB_TOKEN` のイベント連鎖制限を回避します。秘密鍵をログ・Issue・文書に含めません。設定手順と確認状況は yuu-hub のローカル報告を参照し、組織向け規約として扱いません。
- 既存URLを変える場合は、リンクを直し、必要なリダイレクトを設定します。
- サイトは個人運用です。個人環境をAteliers-Devの組織方針として記述しません。

