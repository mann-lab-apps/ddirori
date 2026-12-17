import fs from 'node:fs';
import { setTimeout } from 'node:timers/promises';

const origin = 'https://ddirori.com';
const manifest = JSON.parse(fs.readFileSync(new URL('../src/download-manifest.json', import.meta.url), 'utf8'));
const { version, releaseDate, releasePublished } = manifest;
const key = (process.env.SCORE_INDEXNOW_KEY ?? '').trim();

if (!key) {
  console.log('IndexNow skipped: the site key is unavailable.');
  process.exit(0);
}
if (!/^[a-fA-F0-9-]{8,128}$/.test(key) || !releasePublished || !/^\d+\.\d+\.\d+(?:-alpha\.\d+)?$/.test(version)) {
  throw Error('Invalid IndexNow key or unpublished Studio release');
}

const keyLocation = `${origin}/studio/${key}.txt`;
const studioPath = '/studio/';
const archivePath = '/studio/releases/';
const releasePath = `${archivePath}${version}/`;
const urlList = [studioPath, archivePath, releasePath].map(path => origin + path);
const expectedSitemapEntry = `<loc>${origin}${releasePath}</loc><lastmod>${releaseDate}</lastmod>`;

async function readPublicPage(path) {
  const response = await fetch(origin + path, { redirect: 'error', signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw Error(`HTTP ${response.status} while checking the public site`);
  return response.text();
}

async function siteHasRelease() {
  const [studio, archive, release, sitemap, keyFile] = await Promise.all([
    readPublicPage(studioPath),
    readPublicPage(archivePath),
    readPublicPage(releasePath),
    readPublicPage('/sitemap.xml'),
    readPublicPage(new URL(keyLocation).pathname),
  ]);
  return studio.includes(`data-version>공개 프리릴리즈 · ${version}</p>`) &&
    studio.includes(`href="${archivePath}"`) &&
    archive.includes(`href="${releasePath}"`) &&
    release.includes(`rel="canonical" href="${origin}${releasePath}"`) &&
    release.includes('name="robots" content="index,follow"') &&
    sitemap.includes(expectedSitemapEntry) &&
    keyFile.trim() === key;
}

let ready = false;
for (let attempt = 0; attempt < 5; attempt += 1) {
  // Pages can briefly serve the preceding deployment at the custom domain.
  ready = await siteHasRelease().catch(() => false);
  if (ready) break;
  if (attempt < 4) await setTimeout(5_000);
}
if (!ready) throw Error(`The public Studio ${version} pages, sitemap, or key did not match the deployment`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList }),
  signal: AbortSignal.timeout(15_000),
});
if (![200, 202].includes(response.status)) throw Error(`IndexNow returned HTTP ${response.status}`);
console.log(`IndexNow received ${urlList.length} Studio URLs for ${version} (HTTP ${response.status}).`);
