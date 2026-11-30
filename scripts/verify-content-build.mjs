import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const build = path.join(root, 'build');
const exists = async (file) => access(file).then(() => true, () => false);

const publicRoutes = [
  'docs/overview/index.html', 'docs/site-guide/index.html', 'docs/about/index.html',
  'docs/brand-colors/index.html', 'docs/philosophy/index.html', 'docs/methodology/index.html',
  'docs/task-management/index.html', 'docs/research/index.html',
  'docs/task-management-validation/index.html', 'docs/environment/index.html',
  'docs/activity-log/index.html', 'docs/activity-log/2026/2026-10/index.html',
  'docs/activity-log/2026/2026-11/index.html', 'docs/contact/index.html',
  'docs/privacy-policy/index.html', 'docs/cookie-policy/index.html',
  'docs/terms-of-use/index.html', 'docs/copyright-license/index.html', 'docs/site-policy/index.html',
];

for (const route of publicRoutes) {
  assert.equal(await exists(path.join(build, route)), true, `公開ページが生成されていません: /${route.replace(/\/index\.html$/, '')}`);
}

for (const route of [
  'docs/activity-log-issue-registration/index.html',
  'docs/activity-log-issue-validator/index.html',
  'docs/activity-log-task-handler/index.html',
]) {
  assert.equal(await exists(path.join(build, route)), false, `内部運用文書が公開ページとして生成されています: /${route}`);
}

const guidelineRedirect = await readFile(path.join(build, 'docs/activity-log-guidelines/index.html'), 'utf8');
assert.match(guidelineRedirect, /\/docs\/activity-log(?:["'\/])/u, '規約の旧URLがActivity Logへ転送されていません');
assert.doesNotMatch(guidelineRedirect, /Activity Log の記録・更新規約/u, '運用文書本文が旧URLに生成されています');

const november = await readFile(path.join(build, 'docs/activity-log/2026/2026-11/index.html'), 'utf8');
assert.match(november, /\bid\s*=\s*(?:"2026-11-29"|'2026-11-29'|2026-11-29)(?:\s|>)/u, '代表日付アンカーが維持されていません');

const home = await readFile(path.join(build, 'index.html'), 'utf8');
assert.match(home, /\/docs\/activity-log\/2026\/2026-11#2026-11-29/u, 'Recent Activityの月・日リンクが生成されていません');

console.log('公開ルート、Activity Log のURL・アンカー、内部運用文書の非公開を確認しました。');
