import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import { dirname } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const origin = 'https://ddirori.com';
const studioPath = '/studio/';
const archivePath = '/studio/releases/';
const sitemapPath = '/sitemap.xml';
const validVersion = /^\d+\.\d+\.\d+(?:-alpha\.\d+)?$/;
const releasePath = version => `${archivePath}${version}/`;
const fingerprint = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const readJson = async path => JSON.parse(await fs.readFile(path, 'utf8'));

async function validatePublication({ version, releases, key, request, wait }) {
  const keyPath = `${studioPath}${key}.txt`;
  const readPage = async path => {
    const response = await request(origin + path, { redirect: 'error', signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw Error(`HTTP ${response.status} while checking the public site`);
    if (response.headers.get('x-robots-tag')?.toLowerCase().includes('noindex')) {
      throw Error('The public site returned an indexing restriction');
    }
    return response.text();
  };
  const matches = async () => {
    const [studio, archive, sitemap, keyFile, ...notes] = await Promise.all(
      [studioPath, archivePath, sitemapPath, keyPath, ...releases.map(item => releasePath(item.version))].map(readPage)
    );
    return studio.includes(`data-version>공개 프리릴리즈 · ${version}</p>`) &&
      studio.includes(`href="${archivePath}"`) && keyFile.trim() === key &&
      releases.every((item, index) => {
        const path = releasePath(item.version);
        return archive.includes(`href="${path}"`) &&
          notes[index].includes(`rel="canonical" href="${origin}${path}"`) &&
          notes[index].includes('name="robots" content="index,follow"') &&
          sitemap.includes(`<loc>${origin}${path}</loc><lastmod>${item.date}</lastmod>`);
      });
  };

  for (let attempt = 0; attempt < 5; attempt += 1) {
    // The custom domain can briefly serve the preceding Pages deployment.
    if (await matches().catch(() => false)) return origin + keyPath;
    if (attempt < 4) await wait(5_000);
  }
  throw Error(`The public Studio ${version} pages, sitemap, or key did not match the deployment`);
}

export async function notifyStudioRelease({
  manifest, releases, previous, key, force = false, request = fetch, wait = setTimeout
}) {
  const { version, releaseDate, releasePublished } = manifest;
  if (!/^[a-fA-F0-9-]{8,128}$/.test(key) || !releasePublished ||
      releases[0]?.version !== version || releases[0]?.date !== releaseDate ||
      releases.some(item => !validVersion.test(item.version))) {
    throw Error('Invalid IndexNow key or unpublished Studio release');
  }

  const receipt = {
    manifest: fingerprint(manifest),
    releases: Object.fromEntries(releases.map(item => [item.version, fingerprint(item)])),
  };
  const changed = releases.filter(item => previous?.releases?.[item.version] !== receipt.releases[item.version]);
  const removed = Object.keys(previous?.releases ?? {}).some(previousVersion => !Object.hasOwn(receipt.releases, previousVersion));
  if (!force && !changed.length && !removed && previous?.manifest === receipt.manifest) {
    return { receipt };
  }

  const latest = releases[0];
  const verified = changed.includes(latest) ? changed : [latest, ...changed];
  const submitted = force || !changed.length ? verified : changed;
  const keyLocation = await validatePublication({ version, releases: verified, key, request, wait });
  const urlList = [studioPath, archivePath, ...submitted.map(item => releasePath(item.version))]
    .map(path => origin + path);
  const response = await request('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(15_000),
  });
  if (![200, 202].includes(response.status)) throw Error(`IndexNow returned HTTP ${response.status}`);
  return { receipt, status: response.status, urlList };
}

async function main() {
  const key = (process.env.SCORE_INDEXNOW_KEY ?? '').trim();
  if (!key) {
    console.log('IndexNow skipped: the site key is unavailable.');
    return;
  }
  const receiptPath = process.env.STUDIO_INDEXNOW_RECEIPT;
  const previous = receiptPath ? await readJson(receiptPath).catch(error => {
    if (error.code === 'ENOENT' || error instanceof SyntaxError) return undefined;
    throw error;
  }) : undefined;
  const manifest = await readJson(new URL('../src/download-manifest.json', import.meta.url));
  const releases = await readJson(new URL('../src/studio-releases.json', import.meta.url));
  const result = await notifyStudioRelease({
    manifest, releases, previous, key, force: process.env.GITHUB_EVENT_NAME === 'workflow_dispatch',
  });
  if (receiptPath) {
    await fs.mkdir(dirname(receiptPath), { recursive: true });
    await fs.writeFile(receiptPath, JSON.stringify(result.receipt) + '\n');
  }
  if (result.urlList) {
    console.log(`IndexNow received ${result.urlList.length} Studio URLs for ${manifest.version} (HTTP ${result.status}).`);
  } else {
    console.log('All published Studio releases have IndexNow receipts.');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
