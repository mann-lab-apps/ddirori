import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { prepareStudioRelease } from './prepare-studio-release.mjs';

const previousVersion = '0.1.0-alpha.51';
const version = '0.1.0-alpha.52';
const tag = `v${version}`;
const previousNotes = {
  version: previousVersion, date: '2026-12-12', title: '이전 제목', summary: '이전 요약', changes: ['이전 변경 사항'],
};
const nextNotes = { title: '새 제목', summary: '새 요약', changes: ['새 변경 사항'] };
const platformDetails = {
  macos: { platform: 'macOS', label: 'macOS', format: 'DMG' },
  windows: { platform: 'Windows', label: 'Windows', format: '설치 파일' },
  linux: { platform: 'Linux', label: 'Linux', format: 'AppImage' },
};
const published = { version, releaseTag: tag, releaseDate: '2026-12-17', releasePublished: true,
  downloads: Object.keys(platformDetails).map(id => ({
    id, fileName: `new-${id}`, url: `https://example.invalid/${id}`, size: '4.1 MB', available: true,
  })),
};
const readRelease = async releaseTag => {
  assert.equal(releaseTag, tag);
  return { manifest: published };
};
const current = {
  version: previousVersion, releaseTag: `v${previousVersion}`, releaseDate: previousNotes.date, releasePublished: true,
  signing: { macOS: 'Developer ID' },
  downloads: Object.entries(platformDetails).map(([id, details]) => ({
    id, ...details, fileName: `old-${id}`, url: `https://example.invalid/old-${id}`,
  })),
};

async function fixture(t, releases = [previousNotes]) {
  const root = await mkdtemp(join(tmpdir(), 'studio-prep-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const src = join(root, 'src');
  await mkdir(src);
  const manifestPath = join(src, 'download-manifest.json');
  const notesPath = join(src, 'studio-releases.json');
  await writeFile(manifestPath, JSON.stringify(current));
  await writeFile(notesPath, JSON.stringify(releases));
  const snapshot = () => Promise.all([manifestPath, notesPath].map(path => readFile(path, 'utf8')));
  const prepare = overrides => prepareStudioRelease({ root, tag, notes: nextNotes, readRelease, ...overrides });
  return { prepare, snapshot, notesPath };
}

test('prepares the public release with older notes and installer presentation intact', async t => {
  const { prepare, snapshot } = await fixture(t);
  assert.deepEqual((await prepare()).changed, ['studio-releases.json', 'download-manifest.json']);
  const prepared = await snapshot();
  const [manifest, notes] = prepared.map(JSON.parse);
  assert.equal(manifest.version, version);
  assert.deepEqual(manifest.signing, current.signing);
  assert.deepEqual(manifest.downloads[0], { ...current.downloads[0], ...published.downloads[0] });
  assert.deepEqual(notes, [{ version, date: published.releaseDate, ...nextNotes }, previousNotes]);
  assert.deepEqual((await prepare({ notes: undefined })).changed, []);
  assert.deepEqual(await snapshot(), prepared);
});

test('checks a preparation without rewriting either file', async t => {
  const { prepare, snapshot } = await fixture(t);
  const before = await snapshot();
  assert.deepEqual((await prepare({ check: true })).changed, ['studio-releases.json', 'download-manifest.json']);
  assert.deepEqual(await snapshot(), before);
});

test('keeps both files as they were when public release verification fails', async t => {
  const { prepare, snapshot } = await fixture(t);
  const before = await snapshot();
  await assert.rejects(prepare({ readRelease: async () => { throw Error('GitHub checksum differs'); } }), /checksum differs/);
  assert.deepEqual(await snapshot(), before);
});

test('resumes a release after only the new notes were written', async t => {
  const { prepare, snapshot } = await fixture(t, [{ version, date: published.releaseDate, ...nextNotes }, previousNotes]);
  const [, notesBefore] = await snapshot();
  assert.deepEqual((await prepare({ notes: undefined })).changed, ['download-manifest.json']);
  const [manifest, notesAfter] = await snapshot();
  assert.equal(JSON.parse(manifest).version, version);
  assert.equal(notesAfter, notesBefore);
});

test('refuses an older tag and rejects a new release without notes before requesting public assets', async t => {
  const { prepare, snapshot } = await fixture(t);
  const before = await snapshot();
  const unexpectedRequest = async () => assert.fail('Public assets should not be requested');
  await assert.rejects(prepare({ tag: 'v0.1.0-alpha.50', readRelease: unexpectedRequest }), /older version/);
  await assert.rejects(prepare({ notes: undefined, readRelease: unexpectedRequest }), /Supply release notes/);
  assert.deepEqual(await snapshot(), before);
});

test('preserves a source change made while checking public assets', async t => {
  const { prepare, snapshot, notesPath } = await fixture(t);
  const [manifestBefore] = await snapshot();
  const manual = JSON.stringify([{ ...previousNotes, summary: '다른 작업에서 수정한 기존 요약' }]);
  const verifyDuringEdit = async releaseTag => {
    await writeFile(notesPath, manual);
    return readRelease(releaseTag);
  };
  await assert.rejects(prepare({ readRelease: verifyDuringEdit }), /Source changed during release preparation/);
  assert.deepEqual(await snapshot(), [manifestBefore, manual]);
});

test('updates existing notes for the same version without changing the manifest or duplicating notes', async t => {
  const { prepare, snapshot } = await fixture(t);
  await prepare();
  const [manifestBefore] = await snapshot();
  const correction = { ...nextNotes, summary: '수정한 새 요약' };
  assert.deepEqual((await prepare({ notes: correction })).changed, ['studio-releases.json']);
  const [manifestAfter, notes] = await snapshot();
  assert.equal(manifestAfter, manifestBefore);
  assert.deepEqual(JSON.parse(notes), [{ version, date: published.releaseDate, ...correction }, previousNotes]);
});
