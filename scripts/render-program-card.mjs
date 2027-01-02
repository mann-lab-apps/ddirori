// Generate the 1200 × 630 social preview using the real cover and site styles.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.env.DDIRORI_PLAYWRIGHT ?? 'playwright');
const url = new URL('program/', process.env.DDIRORI_LANDING_URL ?? 'http://127.0.0.1:8110/');
assert(['localhost','127.0.0.1'].includes(url.hostname));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport:{width:1200,height:630} });
  await page.goto(url.href);
  await page.addStyleTag({content:`
    body {background:#dff3ff}
    .site-header, .site-footer, .program-instructions, .program-help, .program-actions, .program-local,
    .design-picker, .recital-controls, .recital figcaption {display:none !important}
    .program-hero {padding:0;width:100%;height:630px;gap:0;grid-template-columns:56% 44%;
      background:linear-gradient(110deg,#f6fbff,#c1e5ff)}
    .program-copy {padding:0 0 0 80px;position:relative;z-index:1}
    .program-signature {font-size:30px}
    .program-signature img {width:52px;height:52px}
    .program-copy h1 {font-size:72px;margin:36px 0}
    .program-lead {font-size:24px;color:#254663}
    .recital-stage {overflow:visible;background:transparent;padding:0;transform:translate(-7%,0)}
    .recital-paper {width:62%}
    .recital-sky {width:150%;left:-22%}
  `});
  await page.evaluate(async()=>{
    await Promise.all([...document.querySelectorAll('.recital img')].map(image=>image.decode()));
    await document.fonts.ready;
  });
  await page.screenshot({path:'src/assets/program-preview.png'});
} finally {
  await browser.close();
}
