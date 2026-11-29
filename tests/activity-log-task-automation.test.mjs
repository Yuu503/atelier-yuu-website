import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {assertMonthContentMatchesTask, htmlToVisibleText, monthRecordContainsDate, toVisibleActivityText} from '../scripts/activity-log-task-automation.mjs';

const task = {
  targetDate: '2026-11-29',
  activityEntries: ['確認した活動を記録します。', '既存の内容は変更しません。'],
};

test('既存PRの対象日と活動内容が Issue と一致するときだけ再利用できる', () => {
  const content = `---\ntitle: 2026年11月\n---\n\n<div className="activityLogMonth">\n\n## 11月29日 {/* #2026-11-29 */}\n\n- 確認した活動を記録します。\n- 既存の内容は変更しません。\n\n## 11月28日 {/* #2026-11-28 */}\n\n- 既存記録です。\n\n</div>\n`;
  assert.doesNotThrow(() => assertMonthContentMatchesTask(content, task));
  assert.throws(() => assertMonthContentMatchesTask(content.replace('既存の内容は変更しません。', '別内容。'), task), {code: 'EXISTING_PR_CONTENT_MISMATCH'});
  assert.throws(() => assertMonthContentMatchesTask(content.replace('## 11月29日', '## 11月27日'), task), {code: 'EXISTING_PR_TARGET_MISSING'});
});

test('Issue automation uses a pinned App token action, scoped permissions, and safe triggers', async () => {
  const workflow = await readFile(new URL('../.github/workflows/activity-log-automation.yml', import.meta.url), 'utf8');
  assert.match(workflow, /issues:\s*\r?\n\s*types: \[opened, reopened, edited, labeled\]/);
  assert.match(workflow, /workflow_dispatch:\s*\r?\n\s*inputs:\s*\r?\n\s*issue-number:/);
  assert.match(workflow, /uses: actions\/create-github-app-token@[a-f0-9]{40} # v3\.4\.0/);
  assert.match(workflow, /app-id: \$\{\{ vars\.TASK_AUTOMATION_APP_ID \}\}/);
  assert.match(workflow, /permission-contents: write/);
  assert.match(workflow, /permission-issues: write/);
  assert.match(workflow, /permission-pull-requests: write/);
  assert.match(workflow, /permission-actions: read/);
  assert.match(workflow, /ref: main/);
  assert.match(workflow, /permissions:\s*\r?\n\s*contents: read\r?\n\s*issues: read/);
});

test('PR の必須 build 完了後に Issue と PR の内容を再検証してから自動マージする', async () => {
  const source = await readFile(new URL('../scripts/activity-log-task-automation.mjs', import.meta.url), 'utf8');
  const buildCheck = source.indexOf('await waitForRequiredBuild(pull.head.sha)');
  const pullCheck = source.indexOf('const currentPull = (await request(`/repos/${repo}/pulls/${pull.number}`)).data', buildCheck);
  const issueCheck = source.indexOf('const latestBeforeMerge = await validateLatest(number, baseHead)', pullCheck);
  const prCheck = source.indexOf('await assertPullRequestMatchesTask(currentPull, latestBeforeMerge.validation.task, filePath)', issueCheck);
  const merge = source.indexOf('await enableAutoMerge(currentPull)', prCheck);
  assert.ok(buildCheck >= 0 && pullCheck > buildCheck && issueCheck > pullCheck && prCheck > issueCheck && merge > prCheck);
  assert.match(source, /PR_CHANGED_DURING_BUILD/);
  assert.match(source, /ISSUE_CHANGED_BEFORE_MERGE/);
  assert.match(source, /async function waitForRequiredBuild\(headSha\)/);
});

test('公開ページ検証は HTML text と Markdown 表示文を比較する', () => {
  assert.equal(toVisibleActivityText('**確認**した [PR #31](https://example.test/31) を見る'), '確認した PR #31 を見る');
  assert.equal(htmlToVisibleText('<p>確認した PR #31 を見る &amp; 続ける</p>'), '確認した PR #31 を見る & 続ける');
});

test('月次ファイルの存在と対象日レコードの存在を区別する', () => {
  const content = '## 11月19日 {/* #2026-11-19 */}\n\n- 記録済み。\n';
  assert.equal(monthRecordContainsDate(content, '2026-11-29'), false);
  assert.equal(monthRecordContainsDate(content, '2026-11-19'), true);
  assert.equal(monthRecordContainsDate(content, '../2026-11'), false);
});

