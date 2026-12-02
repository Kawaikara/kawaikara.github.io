import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { translateDocumentationText } from '../src/i18n/documentation.ts';

const manifest = JSON.parse(await readFile(new URL('../src/data/documentation-versions.json', import.meta.url)));

test('every human-readable App and Bundle navigation title has Korean and Japanese labels', () => {
  const identifiers = new Set(['Plugin', 'Plugins']);
  for (const version of manifest.versions) {
    for (const group of version.navigation['app-design'] ?? []) {
      for (const title of [group.title, ...group.items.map((item) => item.title)]) {
        if (identifiers.has(title)) continue;
        for (const locale of ['ko', 'ja']) {
          const translated = translateDocumentationText(locale, title);
          assert.match(translated, locale === 'ko' ? /[가-힣]/ : /[ぁ-んァ-ン一-龯]/, `${locale}: ${title}`);
        }
      }
    }
  }
});

test('translate compound categories and browser titles while preserving code identifiers', () => {
  assert.equal(translateDocumentationText('ko', 'APP Design · Architecture'), 'APP 설계 · 아키텍처');
  assert.equal(translateDocumentationText('ja', 'Provider and Page Lifecycle · Kawaikara 3.0.0 Docs'), 'Provider とページのライフサイクル · Kawaikara 3.0.0 Docs');
  assert.equal(translateDocumentationText('ko', 'Architecture overview'), '아키텍처 개요');
  for (const locale of ['ko', 'en', 'ja']) {
    assert.equal(translateDocumentationText(locale, 'AbstractUrlProvider'), 'AbstractUrlProvider');
    assert.equal(translateDocumentationText(locale, 'afterLoad'), 'afterLoad');
  }
});

test('page titles absent from the navigation, including the App landing page, are localized', async () => {
  const root = new URL('../src/content/reference/', import.meta.url);
  for (const name of await readdir(root, { recursive: true })) {
    if (!name.includes('/app-design/') || name.includes('/i18n/') || !name.endsWith('.md')) continue;
    const markdown = await readFile(new URL(name, root), 'utf8');
    const title = JSON.parse(markdown.match(/^title: (.+)$/m)[1]);
    if (['Plugin', 'package.json'].includes(title)) continue;
    assert.match(translateDocumentationText('ko', title), /[가-힣]/, title);
    assert.match(translateDocumentationText('ja', title), /[ぁ-んァ-ン一-龯]/, title);
  }
});
