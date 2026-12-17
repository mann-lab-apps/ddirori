import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readPublishedStudioRelease, studioVersionFromTag, verifyInstallerPlatforms } from './verify-studio-release.mjs';

const manifestFile = 'download-manifest.json';
const notesFile = 'studio-releases.json';
const json = value => JSON.stringify(value, null, 2) + '\n';
const nonemptyText = value => typeof value === 'string' && value.trim().length > 0;

function assertReleaseOrder(version, currentVersion) {
  studioVersionFromTag(`v${currentVersion}`);
  const current = currentVersion.match(/\d+/g).map(BigInt);
  const next = version.match(/\d+/g).map(BigInt);
  const firstDifference = next.findIndex((part, index) => part !== current[index]);
  assert(firstDifference === -1 || next[firstDifference] > current[firstDifference],
    `Refusing to replace Studio ${currentVersion} with an older version ${version}`);
}

export async function prepareStudioRelease({ root, tag, notes, check = false, readRelease = readPublishedStudioRelease }) {
  const version = studioVersionFromTag(tag);
  const source = join(root, 'src');
  const manifestPath = join(source, manifestFile);
  const notesPath = join(source, notesFile);
  const [originalManifest, originalNotes] = await Promise.all([readFile(manifestPath, 'utf8'), readFile(notesPath, 'utf8')]);
  const current = JSON.parse(originalManifest);
  const releases = JSON.parse(originalNotes);
  assertReleaseOrder(version, current.version);
  verifyInstallerPlatforms(current.downloads);
  assert(releases[0]?.version === current.version || releases[0]?.version === version,
    'The newest existing change notes belong to a different release preparation');

  const draft = notes ?? releases.find(release => release.version === version);
  assert(nonemptyText(draft?.title) && nonemptyText(draft.summary) &&
    Array.isArray(draft.changes) && draft.changes.length && draft.changes.every(nonemptyText),
    'Supply release notes with a title, summary, and one or more changes');

  const { manifest: published } = await readRelease(tag);
  const nextManifest = {
    ...current, ...published,
    downloads: current.downloads.map(item => ({
      ...item, ...published.downloads.find(download => download.id === item.id),
    })),
  };
  const nextNotes = [{
    version, date: published.releaseDate, title: draft.title.trim(), summary: draft.summary.trim(),
    changes: draft.changes.map(change => change.trim()),
  }, ...releases.filter(release => release.version !== version)];

  const files = [
    { path: notesPath, name: notesFile, before: originalNotes, after: json(nextNotes), unchanged: json(releases) === json(nextNotes) },
    { path: manifestPath, name: manifestFile, before: originalManifest, after: json(nextManifest), unchanged: json(current) === json(nextManifest) },
  ];
  const changed = files.filter(file => !file.unchanged);
  if (check || !changed.length) return { version, changed: changed.map(file => file.name) };

  const out = join(root, 'out');
  await mkdir(out, { recursive: true });
  const staging = await mkdtemp(join(out, 'studio-release-'));
  try {
    await Promise.all(changed.map(file => writeFile(join(staging, file.name), file.after)));
    for (const file of files) {
      assert.equal(await readFile(file.path, 'utf8'), file.before, `Source changed during release preparation: ${file.name}`);
    }
    // Put the manifest last so the build rejects a version mismatch until a retry finishes.
    for (const file of changed) await rename(join(staging, file.name), file.path);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
  return { version, changed: changed.map(file => file.name) };
}

async function main([tag, ...args]) {
  const [file, ...unexpected] = args.filter(argument => argument !== '--check');
  assert(tag && !unexpected.length && !file?.startsWith('-'),
    'Usage: node scripts/prepare-studio-release.mjs <v0.1.0-alpha.N> [notes.json] [--check]');
  const check = args.includes('--check');
  const notes = file ? JSON.parse(await readFile(file, 'utf8')) : undefined;
  const root = fileURLToPath(new URL('../', import.meta.url));
  const result = await prepareStudioRelease({ root, tag, notes, check });
  if (result.changed.length) {
    const files = result.changed.map(name => `src/${name}`).join(', ');
    if (check) throw Error(`Studio ${result.version} needs preparation in ${files}`);
    console.log(`Prepared Studio ${result.version}: ${files}`);
  } else {
    console.log(`Studio ${result.version} already matches the public release and change notes.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
