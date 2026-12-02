import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { load } from '../scripts/typedoc-localize.mjs';

function converterFor(catalog) {
  const directory = mkdtempSync(
    path.join(os.tmpdir(), 'api-translation-test-'),
  );
  const filename = path.join(directory, 'ko.json');
  writeFileSync(filename, JSON.stringify(catalog));
  const previous = process.env.KAWAI_DOC_TRANSLATIONS_FILE;
  process.env.KAWAI_DOC_TRANSLATIONS_FILE = filename;
  let resolve;
  try {
    load({
      converter: {
        on: (_event, callback) => {
          resolve = callback;
        },
      },
    });
  } finally {
    if (previous === undefined) delete process.env.KAWAI_DOC_TRANSLATIONS_FILE;
    else process.env.KAWAI_DOC_TRANSLATIONS_FILE = previous;
    rmSync(directory, { recursive: true });
  }
  return (comment) =>
    resolve({ project: { reflections: { example: { comment } } } });
}

test('translates prose and parameter tags while preserving examples and references', () => {
  const convert = converterFor({
    'Read `value`. @param input - Untrusted data.':
      'value를 읽습니다. @param input - 신뢰할 수 없는 데이터입니다.',
    '@deprecated Use the replacement.': '@deprecated 대체 API를 사용하세요.',
  });
  const comment = {
    summary: [
      { kind: 'text', text: 'Read ' },
      { kind: 'code', text: '`value`' },
      { kind: 'text', text: '.' },
    ],
    blockTags: [
      { tag: '@param', content: [{ kind: 'text', text: 'Untrusted data.' }] },
      {
        tag: '@deprecated',
        content: [{ kind: 'text', text: 'Use the replacement.' }],
      },
      { tag: '@example', content: [{ kind: 'code', text: 'example()' }] },
      {
        tag: '@see',
        content: [{ kind: 'inline-tag', text: 'SomeClass.member' }],
      },
    ],
  };
  convert(comment);
  assert.equal(comment.summary[0].text, 'value를 읽습니다.');
  assert.equal(
    comment.blockTags[0].content[0].text,
    '신뢰할 수 없는 데이터입니다.',
  );
  assert.equal(comment.blockTags[1].content[0].text, '대체 API를 사용하세요.');
  assert.equal(comment.blockTags[2].content[0].text, 'example()');
  assert.equal(comment.blockTags[3].content[0].text, 'SomeClass.member');
});

test('rejects missing prose instead of silently generating mixed-language documentation', () => {
  const convert = converterFor({});
  assert.throws(
    () =>
      convert({
        summary: [{ kind: 'text', text: 'A newly added contract.' }],
        blockTags: [],
      }),
    /Missing Korean API translations/,
  );
});

test('rejects translations that drop contract tags', () => {
  assert.throws(
    () =>
      converterFor({ 'Read data. @returns A result.': '데이터를 읽습니다.' }),
    /Translation tags differ/,
  );
});
