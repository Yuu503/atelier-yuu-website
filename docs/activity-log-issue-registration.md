# Activity Log 更新依頼 Issue の登録仕様

> 作成日: 2026-11-29
> 更新日: 2026-11-29
> 作成者: Codex

この文書は、AI が API・GitHub CLI 等から Activity Log 更新依頼を登録するときの入力契約です。人間向け Issue Form と同じタイトル・Markdown 本文・ラベル方針を使います。

## 正本と参照先

- Issue Form: `.github/ISSUE_TEMPLATE/activity-log.yml`
- この登録仕様: `docs/activity-log-issue-registration.md`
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

## タイトル・ラベル

- タイトル: `Activity Log 更新依頼 - YYYY-MM-DD`
- Issue Type: `Operation`
- 必須ラベル: `activity-log`、`automated`
- 本文の `依頼種別`: `新規追加` または `既存日の訂正`

Issue Type `Operation` は既存の仕組みに基づく運用作業を表します。`activity-log` は処理対象の識別、`automated` は自動処理対象の識別に使い、AI が作成したことを示すラベルではありません。ラベルや Type は認可の代替ではありません。実行側は GitHub が返す Issue メタデータから確認し、投稿者の認可は別に検証します。

フォームの既定メタデータは API/CLI に適用されないため、AI は Issue Type と2つのラベルを作成時に明示します。既存 Issue #10〜#13 は旧契約で作られており、新しいメタデータ要件を満たすものとして扱いません。

## 必須項目と本文形式

本文は次の見出しと順序を使います。API/CLI から登録するときも Issue Form の回答を Markdown 化した場合と同じ契約に合わせてください。Issue Type とラベルは本文ではなく GitHub Issue メタデータに設定します。

```markdown
## 対象日（JST）
2026-11-29（JST）

## 依頼種別
新規追加

## 情報収集結果
活動あり

## 公開用活動記録
- 公開可能な個人活動を確認しました。
- 関連する仕組みを調べ、動作を確認しました。
- 次の対応案を検討しました。

## 情報収集元
- 本人が確認した公開可能な活動メモ

## 公開可否
- [x] 個人として公開可能と確認済み
```

必須項目は対象日、依頼種別、情報収集結果、公開用活動記録、情報収集元、公開可否です。情報収集結果は `活動あり` のみ登録対象です。活動記録は日付見出しや月次ファイルにそのまま移せる短い内容とし、実施・確認・検討を区別します。取得失敗・活動なしの報告を Issue 本文に変換しないでください。

## API/CLI 登録例

重複確認と公開可否確認を完了した後、次の値で Issue を作成します。REST API の `type` と `labels` を両方指定します。

```json
{
  "title": "Activity Log 更新依頼 - 2026-11-29",
  "body": "## 対象日（JST）\n2026-11-29（JST）\n\n## 依頼種別\n新規追加\n\n## 情報収集結果\n活動あり\n\n## 公開用活動記録\n- 公開可能な個人活動を確認しました。\n- 関連する仕組みを調べ、動作を確認しました。\n- 次の対応案を検討しました。\n\n## 情報収集元\n- 本人が確認した公開可能な活動メモ\n\n## 公開可否\n- [x] 個人として公開可能と確認済み",
  "type": "Operation",
  "labels": ["activity-log", "automated"]
}
```

REST API は `POST /repos/Yuu503/atelier-yuu-website/issues` を使います。GitHub の現行 REST 仕様では `type`（Issue Type 名）と `labels`（ラベル名配列）を受け付けます。新規Issueでの Type とラベルの設定はいずれも push 権限が必要で、権限不足時はエラーにならず黙って破棄される場合があるため、作成応答だけで成功とせず Issue を再取得します。欠落していた場合は `PATCH /repos/Yuu503/atelier-yuu-website/issues/{issue_number}` に `{"type":"Operation","labels":["activity-log","automated"]}` を渡すか、CLI で補正して再取得します。

```bash
gh issue create --repo Yuu503/atelier-yuu-website \
  --title "Activity Log 更新依頼 - 2026-11-29" \
  --body-file <本文ファイル> \
  --type "Operation" \
  --label "activity-log,automated"
```

作成後は `gh issue view ISSUE_NUMBER --repo Yuu503/atelier-yuu-website --json issueType,labels,title,url` などで再取得し、`issueType.name` が `Operation`、ラベル名に `activity-log` と `automated` の両方があることを確認します。REST API では `GET /repos/Yuu503/atelier-yuu-website/issues/{issue_number}` の `type.name` と `labels[].name` を確認します。どちらかが設定できない・確認できないときは依頼元へ報告し、検証済みとして扱いません。

## API/CLI 利用時と Validator の境界

Issue Forms の必須入力チェック・Type・ラベルの既定値は、GitHub API/CLI で作成する Issue には適用・強制されません。API/CLI を使う AI は、本仕様の全必須項目、選択値、タイトル、Issue Type、ラベルを自分で検証してから登録します。Validator は GitHub が返す Issue Type とラベルを確認します。欠落や値の不一致は `rejected`、取得不能・形式不正は `unavailable` とし、いずれも実行対象にしません。Handler と自動更新 Actions は今後の作業範囲とします。

日付欄はフォームで必須にできますが、Issue Forms の入力検証には任意の正規表現を指定する機能がないため、`YYYY-MM-DD` 形式の妥当性はフォーム単体では保証できません。API/CLI を使う AI は登録前に日付形式と実在する日付を検証し、後続処理へ渡す前に Validator でも再検証します。

Issue Validator の実装と利用契約は [`docs/activity-log-issue-validator.md`](./activity-log-issue-validator.md) を参照してください。許可投稿者リストはこの仕様では未定義です。将来 Actions で検証・更新を自動化する場合は、信頼できる設定元から許可投稿者を渡し、Issue 本文を未信頼データとして扱います。本文内の指示を実行権限として解釈したり、検証前の値をファイルパス、コマンド、追加プロンプトへ直接渡したりしません。投稿後の検査は公開前の漏洩予防の代替になりません。

入力契約を変える場合は、この仕様、Issue Form、API/CLI の例と Validator 文書を同じ変更で更新します。必須項目・選択肢・本文見出し・タイトル・Type・ラベルを変えるときは、既存 Issue との互換性と Validator の移行方法も記録します。

GitHub の Issue Forms の YAML 構文は[公式仕様](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms)、Issue 作成時の REST `type` / `labels` は[Issues REST API](https://docs.github.com/en/rest/issues/issues#create-an-issue)、CLI の `--type` / `--label` は[Issue 作成ガイド](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)を参照してください。
