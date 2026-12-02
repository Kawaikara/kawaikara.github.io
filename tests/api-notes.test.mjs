import assert from 'node:assert/strict';
import test from 'node:test';
import { indexApiNotes, selectContentLocale } from '../src/data/api-notes.ts';

const target = '/api/staging/3.0.0/site-api/Provider/classes/AbstractUrlProvider/';
const note = (locale, path = target) => ({ id: `provider.${locale}`, data: { target: path, locale } });

test('notes bind to an exact version and preserve every translation', () => {
  const translations = [note('ko'), note('en'), note('ja')];
  const nextVersion = target.replace('3.0.0', '3.1.0');
  const index = indexApiNotes(translations, new Set([target, nextVersion]));
  assert.deepEqual(index.get(target), translations);
  assert.equal(index.has(nextVersion), false);
});

test('removed API targets and duplicate translations fail rather than silently disappear', () => {
  assert.throws(() => indexApiNotes([note('ko')], new Set()), /provider.ko targets a missing page/);
  assert.throws(() => indexApiNotes([note('ko'), note('ko')], new Set([target])), /Duplicate API notes/);
});

test('select the requested translation, then English, and never an unrelated language', () => {
  assert.equal(selectContentLocale(['en', 'ko', 'ja'], 'ja'), 'ja');
  assert.equal(selectContentLocale(['en', 'ko'], 'ja'), 'en');
  assert.equal(selectContentLocale(['ko'], 'ja'), undefined);
});
