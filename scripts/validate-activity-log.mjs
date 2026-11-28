import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const blogDirectory = path.resolve('blog');
async function findMarkdownFiles(directory, prefix = '') {
  const matches = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const relativePath = path.join(prefix, entry.name);
    if (entry.isDirectory()) {
      matches.push(...(await findMarkdownFiles(path.join(directory, entry.name), relativePath)));
    } else if (/\.(md|mdx)$/.test(entry.name)) {
      matches.push(relativePath);
    }
  }
  return matches;
}

const markdownFiles = await findMarkdownFiles(blogDirectory);
const files = markdownFiles.filter((name) =>
  /^\d{4}-\d{2}-\d{2}-.+\.(md|mdx)$/.test(name),
);
const keys = new Map();
const tagSource = await readFile(path.join(blogDirectory, 'tags.yml'), 'utf8');
const allowedTags = new Set(
  [...tagSource.matchAll(/^([A-Za-z][A-Za-z0-9_-]*):\s*$/gm)].map((match) => match[1]),
);
const errors = [];
for (const file of markdownFiles) {
  if (!files.includes(file)) {
    errors.push(`${file}: YYYY-MM-DD-short-slug のファイル名にしてください`);
  }
}
const jstDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

for (const file of files) {
  const filenameDate = file.slice(0, 10);
  const previous = keys.get(filenameDate);
  if (previous) {
    errors.push(`${filenameDate}: 日付が重複しています (${previous}, ${file})`);
  } else {
    keys.set(filenameDate, file);
  }

  const content = await readFile(path.join(blogDirectory, file), 'utf8');
  const frontMatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const dateMatch = frontMatter?.[1].match(/^date:\s*(.+)$/m);
  if (!dateMatch) {
    errors.push(`${file}: front matter に date がありません`);
    continue;
  }

  const dateValue = dateMatch[1].trim().replace(/^['"]|['"]$/g, '');
  const date = new Date(dateValue);
  if (!dateValue.endsWith('+09:00') || Number.isNaN(date.valueOf())) {
    errors.push(`${file}: date は有効な JST (+09:00) の日時にしてください`);
  } else if (jstDate.format(date) !== filenameDate) {
    errors.push(`${file}: ファイル名の日付と JST date が一致しません`);
  }

  const tagsField = frontMatter[1].match(/^tags:\s*(.*)$/m);
  const tagsMatch = frontMatter[1].match(/^tags:\s*\[([^\]]*)\]\s*$/m);
  if (tagsField && !tagsMatch) {
    errors.push(`${file}: tags はインライン配列で記載してください`);
  }
  const tags = tagsMatch?.[1]
    .split(',')
    .map((tag) => tag.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean) ?? [];
  for (const tag of tags) {
    if (!allowedTags.has(tag)) {
      errors.push(`${file}: 未定義のタグです (${tag})`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${files.length} 件の Activity Log を確認しました。`);
}
