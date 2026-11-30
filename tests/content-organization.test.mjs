import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';

const exists = async (path) => access(new URL(path, import.meta.url)).then(() => true, () => false);

test('Docusaurus publishes content/ under the existing /docs route', async () => {
  const config = await readFile(new URL('../docusaurus.config.ts', import.meta.url), 'utf8');
  assert.match(config, /docs:\s*\{\s*path:\s*['"]content['"]\s*,\s*routeBasePath:\s*['"]docs['"]/);
});

test('public pages and monthly Activity Log records live under content/', async () => {
  for (const file of [
    'about.md', 'activity-log.md', 'brand-colors.md', 'contact.md', 'cookie-policy.md',
    'copyright-license.md', 'environment.md', 'methodology.md', 'overview.md',
    'philosophy.md', 'privacy-policy.md', 'research.md', 'site-guide.md', 'site-policy.md',
    'task-management-validation.md', 'task-management.md', 'terms-of-use.md',
    'activity-log/2026/2026-10.md', 'activity-log/2026/2026-11.md',
  ]) {
    assert.equal(await exists(`../content/${file}`), true, `content/${file} should exist`);
    assert.equal(await exists(`../docs/${file}`), false, `docs/${file} must not remain`);
  }
});

test('operational Activity Log manuals remain in docs/ and out of content/', async () => {
  for (const file of [
    'policies/activity-log-guidelines.md', 'procedures/activity-log-issue-registration.md',
    'design/activity-log-issue-validator.md', 'design/activity-log-task-handler.md',
  ]) {
    assert.equal(await exists(`../docs/${file}`), true, `docs/${file} should remain`);
    assert.equal(await exists(`../content/${file}`), false, `content/${file} must not be published`);
  }
});

test('docs/ has an index and only the used classification folders', async () => {
  for (const file of [
    'README.md', 'INDEX.md',
    'policies/README.md', 'design/README.md', 'procedures/README.md',
  ]) {
    assert.equal(await exists(`../docs/${file}`), true, `docs/${file} should exist`);
  }
  for (const folder of ['policies', 'design', 'procedures']) {
    assert.equal(await exists(`../docs/${folder}/INDEX.md`), false, `docs/${folder}/INDEX.md is unnecessary`);
  }
  assert.equal(await exists('../docs/reports'), false, 'unused docs/reports should not be created');
});

test('Activity Log automation separates the content file path from its public URL', async () => {
  const [handler, automation, data] = await Promise.all([
    readFile(new URL('../scripts/activity-log-task-handler.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../scripts/activity-log-task-automation.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../scripts/activity-log-data.mjs', import.meta.url), 'utf8'),
  ]);
  assert.match(handler, /path\.resolve\(root, 'content', 'activity-log'/);
  assert.match(automation, /return `content\/activity-log\/\$\{year\}/);
  assert.match(automation, /https:\/\/atelier-yuu\.dev\/docs\/activity-log\/\$\{year\}/);
  assert.match(automation, /\/docs\/activity-log\/\$\{year\}\/\$\{year\}-\$\{month\}/);
  assert.doesNotMatch(automation, /atelier-yuu\.dev\/content\//);
  assert.match(data, /path\.resolve\('content\/activity-log'\)/);
  assert.match(data, /href: `\/docs\/activity-log\//);
});
