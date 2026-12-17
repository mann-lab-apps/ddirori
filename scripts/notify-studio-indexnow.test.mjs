import assert from 'node:assert/strict';
import { test } from 'node:test';
import { notifyStudioRelease } from './notify-studio-indexnow.mjs';

const origin = 'https://ddirori.com';
const key = '1164e3e7-8634-4243-88b6-08772af10711';
const pathFor = number => `/studio/releases/0.1.0-alpha.${number}/`;
const note = number => ({ version: `0.1.0-alpha.${number}`, date: '2026-12-18', title: `Release ${number}` });

function scenario(numbers, options = {}) {
  const releases = options.releases ?? numbers.map(note);
  const [latest] = releases;
  const manifest = { version: latest.version, releaseDate: latest.date, releasePublished: true, ...options.manifest };
  const pages = Object.fromEntries([
    ['/studio/', `<p data-version>공개 프리릴리즈 · ${manifest.version}</p><a href="/studio/releases/">Archive</a>`],
    ['/studio/releases/', numbers.map(number => `<a href="${pathFor(number)}">Notes</a>`).join('')],
    ['/sitemap.xml', numbers.map(number =>
      `<loc>${origin}${pathFor(number)}</loc><lastmod>${latest.date}</lastmod>`).join('')],
    [`/studio/${key}.txt`, key],
    ...numbers.map(number => [
      pathFor(number), `<link rel="canonical" href="${origin}${pathFor(number)}"><meta name="robots" content="index,follow">`
    ]),
  ]);
  const posts = [];
  const gets = [];
  const waits = [];
  const inputs = {
    manifest, releases, key, previous: options.previous, force: options.force,
    wait: async ms => { waits.push(ms); },
    request: async (requestUrl, requestOptions) => {
      const url = new URL(requestUrl);
      if (url.origin === 'https://api.indexnow.org') {
        assert.equal(url.pathname, '/indexnow');
        assert.equal(requestOptions.method, 'POST');
        posts.push(JSON.parse(requestOptions.body));
        return new Response(null, { status: options.status ?? 202 });
      }
      assert.equal(url.origin, origin);
      assert.equal(requestOptions.redirect, 'error');
      gets.push(url.pathname);
      const override = options.publicResponse?.(url.pathname, gets.filter(path => path === url.pathname).length);
      return override ?? new Response(pages[url.pathname] ?? '', { status: url.pathname in pages ? 200 : 404 });
    },
  };
  return { run: () => notifyStudioRelease(inputs), posts, gets, waits };
}

function expectUrls(run, versions) {
  assert.deepEqual(run.posts, [{
    host: 'ddirori.com', key, keyLocation: `${origin}/studio/${key}.txt`,
    urlList: ['/studio/', '/studio/releases/', ...versions.map(pathFor)].map(path => origin + path),
  }]);
}

test('a subsequent deployment sends the release whose earlier run was canceled', async () => {
  const { receipt } = await scenario([52]).run();
  const subsequent = scenario([53, 52], { previous: receipt });
  const accepted = await subsequent.run();
  expectUrls(subsequent, [53]);
  assert.equal(accepted.status, 202);
  assert(!JSON.stringify(accepted.receipt).includes(key));

  const unchanged = scenario([53, 52], { previous: accepted.receipt });
  assert.deepEqual(await unchanged.run(), { receipt: accepted.receipt });
  assert.deepEqual(unchanged.posts, []);
  assert.deepEqual(unchanged.gets, []);
});

test('a combined deployment notifies both new releases and accepts HTTP 200', async () => {
  const { receipt } = await scenario([52]).run();
  const combined = scenario([54, 53, 52], { previous: receipt, status: 200 });
  assert.equal((await combined.run()).status, 200);
  expectUrls(combined, [54, 53]);
});

test('failed submission can be retried with the prior receipt', async () => {
  const { receipt } = await scenario([52]).run();
  const before = structuredClone(receipt);
  const failure = scenario([53, 52], { previous: receipt, status: 429 });
  await assert.rejects(failure.run(), /HTTP 429/);
  assert.deepEqual(receipt, before);
  const replacement = scenario([53, 52], { previous: receipt });
  await replacement.run();
  expectUrls(replacement, [53]);
});

test('waits through a transient 404 before notifying a newly published version', async () => {
  const delayed = scenario([52], {
    publicResponse: (path, count) => path === pathFor(52) && count === 1 ? new Response(null, { status: 404 }) : undefined
  });
  await delayed.run();
  assert.deepEqual(delayed.waits, [5000]);
  expectUrls(delayed, [52]);
});

test('persists no success when the public release remains unavailable to crawlers', async () => {
  const unavailable = scenario([52], {
    publicResponse: path => path === pathFor(52) ? new Response('', { headers: { 'X-Robots-Tag': 'noindex' } }) : undefined
  });
  await assert.rejects(unavailable.run(), /did not match the deployment/);
  assert.deepEqual(unavailable.waits, [5000, 5000, 5000, 5000]);
  assert.deepEqual(unavailable.posts, []);
});

test('manual resubmission includes the latest page even if its receipt matches', async () => {
  const { receipt } = await scenario([53, 52]).run();
  const manual = scenario([53, 52], { previous: receipt, force: true });
  await manual.run();
  expectUrls(manual, [53]);
});

test('a rollback refreshes Studio and the restored current version', async () => {
  const { receipt } = await scenario([53, 52]).run();
  const rollback = scenario([52], { previous: receipt });
  await rollback.run();
  expectUrls(rollback, [52]);
});

test('a correction to archived notes notifies the changed page', async () => {
  const { receipt } = await scenario([53, 52]).run();
  const corrected = scenario([53, 52], {
    previous: receipt, releases: [note(53), { ...note(52), title: 'Corrected notes' }],
  });
  await corrected.run();
  expectUrls(corrected, [52]);
});


test('a manual resend includes the current release and unsent archive corrections', async () => {
  const { receipt } = await scenario([53, 52]).run();
  const manual = scenario([53, 52], {
    previous: receipt, force: true, releases: [note(53), { ...note(52), title: 'Corrected notes' }],
  });
  await manual.run();
  expectUrls(manual, [53, 52]);
});
