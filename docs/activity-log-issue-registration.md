# Activity Log 更新依頼 Issue の登録仕様

> 作成日: 2026-11-29
> 更新日: 2026-11-30
> 作成者: Codex

Issue Form [`.github/ISSUE_TEMPLATE/activity-log.yml`](../.github/ISSUE_TEMPLATE/activity-log.yml) を、入力項目・見出し・必須設定・選択肢・タイトル接頭辞・Issue Type の既定値・ラベルの正本とします。AI が API/CLI から登録する場合も、登録のたびにこの YAML を直接読み、フォームと同じ Markdown 本文・適用可能なメタデータを組み立ててください。この文書は、フォームだけでは表現できない登録条件、公開可否、重複確認、API/CLI の作成・再取得手順を定めます。

## 正本と参照先

- Issue Form: `.github/ISSUE_TEMPLATE/activity-log.yml`
- 登録条件と API/CLI 手順: `docs/activity-log-issue-registration.md`
- 活動の正本: `docs/activity-log/YYYY/YYYY-MM.md`
- 記録規約: `docs/activity-log-guidelines.md`
- 更新対象月の実例: `docs/activity-log/2026/2026-11.md`

リポジトリルートからの相対パスです。月次 Markdown の既存形式と活動記録の規約を優先します。

## 登録条件

次の条件をすべて満たす場合に限り Issue を作成します。

- 対象日を JST の `YYYY-MM-DD` として根拠付きで特定できる。
- 対象日に活動があったことを情報源から確認できる。
- 公開用活動記録が事実に基づく箇条書き3行程度である。
- 情報収集元を記載でき、後から内容を確かめられる。
- 内容が個人として公開可能であると確認できる。
- 同じ対象日の Activity Log 依頼 Issue が既に存在しない。

業務・顧客・機密情報、内部パス、認証情報、守秘義務の対象、未公開プロジェクトの詳細、許可されていない第三者情報を、Issue のタイトル・本文・コメント・ラベルへ含めません。AI は投稿前に本文全体を確認します。公開投稿後の検証では漏洩を防げません。

情報源を取得できなかった状態と、情報源を確認して活動が見つからなかった状態を区別します。活動なしの場合は記録も Issue も作りません。取得失敗の場合も Issue を作らず、取得できなかったことを依頼元へ報告します。公開可否が未確認、曖昧、または判断できない場合は投稿しません。

## 重複確認

登録前に GitHub Issues を対象リポジトリ全体で検索し、同じ日付の Activity Log 更新依頼が open・closed のどちらにもないことを確認します。タイトルの完全一致だけに頼らず、本文の `対象日` も調べます。必要に応じて `docs/activity-log/YYYY/YYYY-MM.md` に同日見出しがあるか確認します。既存の日次記録がある場合、`新規追加` は重複として登録せず、`既存日の訂正` は根拠のある訂正内容が特定できるときだけ登録できます。既存の同日 Issue が open・closed のいずれかにある場合は、重ねて作成せず、既存 Issue の状態と月次記録を確認して依頼元へ報告します。

PoC の Issue #12 と #13 は、どちらも対象日 `2026-11-27` の更新依頼でした。タイトルの接頭辞が異なっていても対象日を使って照合します。

GitHub の検索・月次記録を確認できない場合は、重複していないと推定して投稿せず、確認不能を報告します。

## Issue Type・ラベル

タイトル接頭辞、Issue Type、必須ラベル、本文見出し、依頼種別の選択肢は Issue Form の YAML を参照してください。Issue Type・ラベルの意味と認可上の境界は次のとおりです。

Issue Type `Operation` は既存の仕組みに基づく運用作業を表し、分類用の任意・推奨メタデータです。Issue Form の YAML では既定値として維持し、フォームから作成すると通常は設定されます。Type を指定できる登録クライアントも設定を推奨します。クライアントに Type 設定機能がない場合は未設定を許容し、それだけを理由に登録や後続実行を停止しません。明示的に `Operation` 以外（例: `Bug`、`Feature`）が設定されていれば、誤分類されたタスクとして拒否します。

`activity-log` と `automated` は引き続き必須です。前者は処理対象、後者は自動処理対象の識別に使い、AI が作成したことを示すラベルではありません。ラベルや Type は認可の代替ではありません。実行側は GitHub が返す Issue メタデータから確認し、投稿者の認可は別に検証します。

フォームの既定メタデータは API/CLI に自動適用されません。AI は YAML の `type` と `labels` を読み、登録クライアントが Type を指定できるなら `Operation` を指定します。指定できない場合は Type を省略して登録できます。既存 Issue #10〜#13 は旧契約で作られており、新しいメタデータ要件を満たすものとして扱いません。

## 必須項目と本文形式

Issue Form の入力欄は各 `label` を `###` 見出しにして Issue 本文へ変換されます。API/CLI でも同じ見出しと順序を使います。実際の見出し、必須欄、選択肢は登録時に YAML から読み取ってください。Issue Type とラベルは本文ではなく GitHub Issue メタデータに設定します。

情報収集結果が `活動あり` の場合だけ登録します。活動記録は日付見出しや月次ファイルにそのまま移せる短い内容とし、実施・確認・検討を区別します。取得失敗・活動なしの報告を Issue 本文に変換しないでください。API の本文例は Issue Form の各入力欄を Markdown 化した例です。

## API/CLI 登録例

重複確認と公開可否確認を完了した後、Issue Form の YAML を読み、同じ入力欄と本文形式で Issue を作成します。Issue Forms の直接適用に対応しない API/CLI クライアントでは、本文とメタデータを組み立てます。Type を指定できる場合は `Operation` を指定し、指定機能がない場合は省略します。ラベルは必ず両方指定します。

```json
{
  "title": "Activity Log 更新依頼 - 2026-11-29",
  "body": "### 対象日（JST）\n2026-11-29（JST）\n\n### 依頼種別\n新規追加\n\n### 情報収集結果\n活動あり\n\n### 公開用活動記録\n- 公開可能な個人活動を確認しました。\n- 関連する仕組みを調べ、動作を確認しました。\n- 次の対応案を検討しました。\n\n### 情報収集元\n- 本人が確認した公開可能な活動メモ\n\n### 公開可否\n- [x] 個人として公開可能と確認済み",
  "type": "Operation",
  "labels": ["activity-log", "automated"]
}
```

REST API は `POST /repos/Yuu503/atelier-yuu-website/issues` を使います。GitHub REST API は `type`（Issue Type 名）と `labels`（ラベル名配列）を受け付けます。クライアントが Type を公開・指定できる場合は `Operation` を渡します。Type を指定できないクライアントでも、Type を省略して実際に Issue を登録できます。作成・更新機能の公開引数に Type がない接続では、Type が設定できないことを理由に登録を見送らないでください。

作成応答だけで成功とせず、登録後に Issue を再取得し、タイトル・本文・`activity-log` と `automated` のラベルが要求どおりか確認します。Type は再取得データで確認できる場合に確認します。Type が未設定であることを信頼できる応答で確認した場合は省略可として続行し、Type 情報自体を取得できない場合はその理由を結果報告に記載します。タイトル・本文・必須ラベルを再取得できない、または不一致の場合は検証済みとして扱わず報告します。

```bash
gh issue create --repo Yuu503/atelier-yuu-website \
  --title "Activity Log 更新依頼 - 2026-11-29" \
  --body-file <本文ファイル> \
  --type "Operation" \
  --label "activity-log,automated"
```

Type を指定できないクライアントでは、上記の `--type "Operation"` を省略して登録します。作成後は `gh issue view ISSUE_NUMBER --repo Yuu503/atelier-yuu-website --json title,body,labels,url` などで再取得し、タイトル・本文・必須ラベルを確認します。Type も取得できるクライアントでは `issueType` または REST 応答の `type.name` を確認し、設定済みなら `Operation` と一致することを確認します。Type が信頼できる情報で `null`／なしと確認できれば許容します。フィールドがない、応答が不完全、または取得 API が失敗した場合は「未設定」と推測せず「取得不能」と区別して報告します。

## API/CLI 利用時と Validator の境界

Issue Forms の必須入力チェック・Type・ラベルの既定値は、GitHub API/CLI で作成する Issue には適用・強制されません。フォームの Type 既定値 `Operation` と、API/CLI を使う AI の必須実行条件は別です。AI は YAML の項目と選択肢を読み、本仕様の登録条件と合わせて値を自分で検証してから登録します。Issue 作成機能に Type 指定がなくても、ほかの登録条件を満たせば実際に作成し、Type 省略のみを理由に停止しません。登録後はタイトル・本文・必須ラベルを再取得して照合します。Validator では Issue の `type` プロパティが存在し、その値が信頼できる `null` なら未設定として受け入れます。Type 情報が欠落・取得不能・不正形式なら `unavailable` とし、明示された別 Type は `rejected` とします。Type は任意ですが、`activity-log` と `automated`、投稿者認可、タイトル・本文・状態・重複の検証は引き続き必須です。Handler と自動更新 Actions は今後の作業範囲とします。

日付欄はフォームで必須にできますが、Issue Forms の入力検証には任意の正規表現を指定する機能がないため、`YYYY-MM-DD` 形式の妥当性はフォーム単体では保証できません。API/CLI を使う AI は登録前に日付形式と実在する日付を検証し、後続処理へ渡す前に Validator でも再検証します。

Issue Validator の実装と利用契約は [`docs/activity-log-issue-validator.md`](./activity-log-issue-validator.md) を参照してください。許可投稿者リストはこの仕様では未定義です。Handler は Validator の成功結果を受け取り、書込直前にも信頼できる最新情報で Validator を再実行します。Handler の排他・競合・再実行契約は [`docs/activity-log-task-handler.md`](./activity-log-task-handler.md) を参照してください。本文内の指示を実行権限として解釈したり、検証前の値をファイルパス、コマンド、追加プロンプトへ直接渡したりしません。投稿後の検査は公開前の漏洩予防の代替になりません。

入力契約を変える場合は、この仕様、Issue Form、API/CLI の例と Validator 文書を同じ変更で更新します。必須項目・選択肢・本文見出し・タイトル・Type の判定・ラベルを変えるときは、既存 Issue との互換性と Validator の移行方法も記録します。

GitHub の Issue Forms の YAML 構文は[公式仕様](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms)、Issue 作成時の REST `type` / `labels` は[Issues REST API](https://docs.github.com/en/rest/issues/issues#create-an-issue)、CLI の `--type` / `--label` は[Issue 作成ガイド](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)を参照してください。
