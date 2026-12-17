import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { verifyStudioRelease } from './verify-studio-release.mjs';

function fixture({ version = '0.1.0-alpha.52', status, respond } = {}) {
  const repositoryUrl = 'https://github.com/mann-lab-apps/in-c';
  const releaseTag = `v${version}`;
  const releaseUrl = `${repositoryUrl}/releases/tag/${releaseTag}`;
  const base = `${repositoryUrl}/releases/download/${releaseTag}/`;
  const checksumsUrl = base + 'SHA256SUMS.txt';
  const hash = 'ab'.repeat(32);
  const manifest = {
    repositoryUrl, version, releaseTag, releaseUrl, checksumsUrl,
    releaseDate: '2026-12-18', releasePublished: true,
    downloads: Object.entries({
      macos: 'mac-universal.dmg', windows: 'windows-x64-setup.exe', linux: 'linux-x86_64.AppImage'
    }).map(([id, suffix]) => {
      const fileName = `Ddirori-Studio-${version}-${suffix}`;
      return { id, fileName, available: true, size: '4.1 MB', url: base + fileName };
    }),
  };
  const checksums = manifest.downloads.map(({ fileName }) => `${hash}  ${fileName}\n`).join('');
  const assets = manifest.downloads.map(({ fileName, url }) => ({
    name: fileName, browser_download_url: url, state: 'uploaded', size: 4_095_000, digest: 'sha256:' + hash,
  }));
  assets.push({
    name: 'SHA256SUMS.txt', browser_download_url: checksumsUrl, state: 'uploaded',
    size: Buffer.byteLength(checksums), digest: 'sha256:' + createHash('sha256').update(checksums).digest('hex'),
  });
  const release = {
    tag_name: releaseTag, html_url: releaseUrl, draft: false, prerelease: true,
    published_at: '2026-12-17T15:05:00Z', assets,
  };
  const requests = [];
  const waits = [];
  const api = `https://api.github.com/repos/mann-lab-apps/in-c/releases/tags/${releaseTag}`;
  const run = () => verifyStudioRelease(manifest, {
    request: async url => {
      requests.push(url);
      if (respond) {
        const response = respond(url, requests.length);
        if (response) return response;
      }
      if (url === api) return status ? new Response(null, { status }) : Response.json(release);
      assert.equal(url, checksumsUrl);
      return new Response(checksums);
    },
    wait: async ms => { waits.push(ms); },
  });
  return { manifest, release, requests, waits, run };
}

test('verifies the published assets, checksums, and Korea release date for current and prior tags', async () => {
  for (const version of ['0.1.0-alpha.52', '0.1.0-alpha.51']) {
    assert.deepEqual(await fixture({ version }).run(), { version, installers: 3, verifiedChecksums: 3 });
  }
});

test('rejects an unpublished Windows installer even when its two static links agree', async () => {
  const { manifest, run } = fixture();
  const windows = manifest.downloads.find(item => item.id === 'windows');
  windows.fileName = windows.fileName.replace('setup.exe', 'missing.exe');
  windows.url = windows.url.replace('setup.exe', 'missing.exe');
  await assert.rejects(run, /Unexpected windows installer link/);
});

test('rejects an expected installer removed from the public release', async () => {
  const { release, run } = fixture();
  release.assets = release.assets.filter(asset => !asset.name.endsWith('AppImage'));
  await assert.rejects(run, /Missing or incorrect public asset: .*AppImage/);
});

test('rejects the right installer with the wrong download size', async () => {
  const { manifest, run } = fixture();
  manifest.downloads[0].size = '4.2 MB';
  await assert.rejects(run, /Installer size differs/);
});

test('rejects drift between the published asset digest and the checksum list', async () => {
  const { release, run } = fixture();
  release.assets[0].digest = 'sha256:' + '00'.repeat(32);
  await assert.rejects(run, /GitHub digest differs from checksum list/);
});

test('rejects ZIP and portable installers omitted from the checksum list when published', async () => {
  for (const suffix of ['mac-universal.zip', 'windows-x64-portable.exe']) {
    const { release, manifest, run } = fixture();
    const name = `Ddirori-Studio-${manifest.version}-${suffix}`;
    release.assets.push({
      name, state: 'uploaded', size: 4095, digest: 'sha256:' + 'ab'.repeat(32),
      browser_download_url: `${manifest.repositoryUrl}/releases/download/${manifest.releaseTag}/${name}`,
    });
    await assert.rejects(run, /Installer is absent from checksum list/);
  }
});

test('rejects a truncated checksum file even when the public URL responds with HTTP 200', async () => {
  const { run } = fixture({ respond: url => url.endsWith('SHA256SUMS.txt') ? new Response('truncated') : undefined });
  await assert.rejects(run, /Published checksum file size differs/);
});

test('rejects a publicly missing tag without retrying', async () => {
  const { run, requests, waits } = fixture({ status: 404 });
  await assert.rejects(run, /GitHub release: HTTP 404/);
  assert.equal(requests.length, 1);
  assert.deepEqual(waits, []);
});

test('recovers when GitHub first returns a transient failure or the connection drops', async () => {
  const { run, requests, waits } = fixture({ respond: (_, attempt) => {
    if (attempt === 1) return new Response(null, { status: 503 });
    if (attempt === 2) throw Error('Connection dropped');
  } });
  assert.equal((await run()).installers, 3);
  assert.deepEqual(waits, [1000, 2000]);
  assert.equal(requests.length, 4);
});
