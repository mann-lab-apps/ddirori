import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const repository = 'mann-lab-apps/in-c';
const github = `https://github.com/${repository}`;
const suffixes = {
  macos: 'mac-universal.dmg',
  windows: 'windows-x64-setup.exe',
  linux: 'linux-x86_64.AppImage',
};
const dateInKorea = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', dateStyle: 'short' });
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

async function getPublicResponse(request, wait, url, label, headers) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await request(url, { headers, signal: AbortSignal.timeout(15_000) }).catch(() => null);
    if (response?.ok) return response;
    const status = response?.status;
    const retriable = !status || status === 429 || status >= 500;
    if (!retriable || attempt === 2) throw Error(`${label}: ${status ? `HTTP ${status}` : 'request failed'}`);
    await wait(1000 * (attempt + 1));
  }
}

export async function verifyStudioRelease(manifest, { request = fetch, wait = setTimeout } = {}) {
  const { version, releaseTag, releaseDate, releasePublished, repositoryUrl, releaseUrl, checksumsUrl, downloads } = manifest;
  assert(/^\d+\.\d+\.\d+-alpha\.\d+$/.test(version) && releaseTag === `v${version}` && releasePublished === true,
    'Studio manifest must identify a public prerelease');
  assert.equal(repositoryUrl, github, 'Unexpected Studio release repository');
  assert.equal(releaseUrl, `${github}/releases/tag/${releaseTag}`, 'Unexpected release page');
  const base = `${github}/releases/download/${releaseTag}/`;
  assert.equal(checksumsUrl, base + 'SHA256SUMS.txt', 'Unexpected checksums URL');
  assert.deepEqual(downloads.map(item => item.id).sort(), Object.keys(suffixes).sort(), 'Each installer platform must appear once');

  const release = await (await getPublicResponse(
    request, wait, `https://api.github.com/repos/${repository}/releases/tags/${releaseTag}`,
    'GitHub release', { Accept: 'application/vnd.github+json' }
  )).json();
  assert(release.tag_name === releaseTag && release.html_url === releaseUrl && release.draft === false &&
    release.prerelease === true && release.published_at, 'GitHub release is not the published Studio prerelease');
  assert.equal(dateInKorea.format(new Date(release.published_at)), releaseDate, 'Studio public release date differs in KST');

  const assets = new Map(release.assets.map(asset => [asset.name, asset]));
  assert.equal(assets.size, release.assets.length, 'GitHub returned duplicate release asset names');
  function publicAsset(name) {
    const asset = assets.get(name);
    assert(asset?.state === 'uploaded' && asset.browser_download_url === base + name && asset.size > 0,
      `Missing or incorrect public asset: ${name}`);
    return asset;
  }

  const sumsAsset = publicAsset('SHA256SUMS.txt');
  const sumsResponse = await getPublicResponse(request, wait, checksumsUrl, 'Studio checksum list');
  const sums = Buffer.from(await sumsResponse.arrayBuffer());
  assert.equal(sums.byteLength, sumsAsset.size, 'Published checksum file size differs');
  assert.equal(`sha256:${sha256(sums)}`, sumsAsset.digest, 'Published checksum file digest differs');

  const checksums = new Map();
  for (const line of sums.toString('utf8').trim().split(/\r?\n/)) {
    const match = /^([a-f0-9]{64})\s+(\S+)$/.exec(line);
    assert(match && !checksums.has(match[2]), 'Invalid or duplicate Studio checksum entry');
    const [, digest, name] = match;
    const asset = publicAsset(name);
    assert.equal(asset.digest, `sha256:${digest}`, `GitHub digest differs from checksum list: ${name}`);
    checksums.set(name, digest);
  }

  for (const item of downloads) {
    const name = `Ddirori-Studio-${version}-${suffixes[item.id]}`;
    assert(item.available === true && item.fileName === name && item.url === base + name,
      `Unexpected ${item.id} installer link: ${item.fileName}`);
    const asset = publicAsset(name);
    assert(checksums.has(name), `Installer is absent from checksum list: ${name}`);
    assert.equal(item.size, `${(asset.size / 1_000_000).toFixed(1)} MB`, `Installer size differs: ${name}`);
  }
  return { version, installers: downloads.length, verifiedChecksums: checksums.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const manifest = JSON.parse(await readFile(process.argv[2] ?? 'dist/download-manifest.json', 'utf8'));
  const verified = await verifyStudioRelease(manifest);
  console.log(`Verified published Studio ${verified.version}: ${verified.installers} installer links and ${verified.verifiedChecksums} asset checksums.`);
}
