import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import qualificationIndexPlugin from '../plugins/qualification-index/index.mjs';

const ROOT = process.cwd();
const BUILD = path.join(ROOT, 'build');
const ORIGIN = 'https://shikaku.antonbase.com';

async function exists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir, predicate) {
  const output = [];
  for (const entry of await fs.readdir(dir, {withFileTypes: true})) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) output.push(...(await walk(absolute, predicate)));
    else if (!predicate || predicate(absolute)) output.push(absolute);
  }
  return output;
}

function fail(message) {
  throw new Error(message);
}

function parseAttrs(raw) {
  const attrs = {};
  for (const match of raw.matchAll(/([:\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? '';
  }
  return attrs;
}

function tags(html, name) {
  const re = new RegExp('<' + name + '\\b([^>]*)>', 'gi');
  return [...html.matchAll(re)].map((match) => ({
    raw: match[0],
    attrs: parseAttrs(match[1]),
  }));
}

function jsonLdNodes(html) {
  const result = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(re)) {
    const attrs = parseAttrs(match[1]);
    if ((attrs.type || '').toLowerCase() !== 'application/ld+json') continue;
    try {
      result.push(JSON.parse(match[2].trim()));
    } catch (error) {
      fail('Invalid JSON-LD: ' + error.message);
    }
  }
  return result;
}

function hasType(value, wanted) {
  if (Array.isArray(value)) return value.some((item) => hasType(item, wanted));
  if (!value || typeof value !== 'object') return false;
  if (value['@type'] === wanted) return true;
  return Object.values(value).some((item) => hasType(item, wanted));
}

function decodeXml(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");
}

function pageTarget(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const clean = decoded.replace(/^\/+/, '');
  if (!clean) return path.join(BUILD, 'index.html');
  if (path.extname(clean)) return path.join(BUILD, clean);
  return path.join(BUILD, clean, 'index.html');
}

function assetTarget(urlValue) {
  let value = urlValue;
  try {
    const url = new URL(urlValue, ORIGIN);
    if (url.origin !== ORIGIN) return null;
    value = url.pathname;
  } catch {
    return null;
  }
  return path.join(BUILD, decodeURIComponent(value).replace(/^\/+/, ''));
}

async function verifyPage(pathname, options = {}) {
  const target = pageTarget(pathname);
  if (!(await exists(target))) fail('Missing generated page: ' + pathname);
  const html = await fs.readFile(target, 'utf8');

  const canonicals = tags(html, 'link')
    .filter((tag) => tag.attrs.rel === 'canonical')
    .map((tag) => tag.attrs.href);
  if (canonicals.length !== 1) {
    fail('Expected exactly one canonical for ' + pathname + ': ' + canonicals.join(', '));
  }
  const expectedCanonical = ORIGIN + pathname;
  if (canonicals[0] !== expectedCanonical) {
    fail('Canonical mismatch for ' + pathname + ': ' + canonicals[0]);
  }
  if (canonicals[0].includes('pages.dev')) {
    fail('pages.dev canonical leaked: ' + pathname);
  }

  const robots = tags(html, 'meta')
    .filter((tag) => (tag.attrs.name || '').toLowerCase() === 'robots')
    .map((tag) => tag.attrs.content || '');
  if (options.noindex && !robots.some((value) => /\bnoindex\b/i.test(value))) {
    fail('Expected noindex: ' + pathname);
  }
  if (options.indexable && robots.some((value) => /\bnoindex\b/i.test(value))) {
    fail('Unexpected noindex: ' + pathname);
  }

  const nodes = jsonLdNodes(html);
  for (const type of options.schemaTypes || []) {
    if (!nodes.some((node) => hasType(node, type))) {
      fail('Missing JSON-LD type ' + type + ': ' + pathname);
    }
  }

  return html;
}

if (!(await exists(BUILD))) fail('build directory does not exist');

// Exercise the actual index plugin, not a duplicated approximation of its
// parser. The current two source documents are production regression cases.
const currentIndex = await qualificationIndexPlugin({siteDir:ROOT}).loadContent();
for (const id of [
  'creative/Media/gijutsu/butai-kikou-chousei-ginoushi-2kyuu',
  'business/Marketing/seo-kentei-2kyuu',
]) {
  const record=currentIndex.qualifications.find(item=>item.id===id);
  assert.ok(record, 'Missing regression document: '+id);
  assert.deepEqual(record.studyHours,{min:null,max:null,label:'情報なし'},id);
}
const hoursFixtures = [
  [
    "勉強時間は、このページの確認日時点で一次資料から再現できないため掲載しません。負荷を見る材料は、学科50題・1時間40分です。",
    "情報なし"
  ],
  [
    "## 学習時間\n\n学科試験は1時間40分です。",
    "情報なし"
  ],
  [
    "勉強時間は掲載しません。\n\n試験時間：2時間",
    "情報なし"
  ],
  [
    "以前掲載した勉強時間30〜50時間を削除しました。",
    "情報なし"
  ],
  [
    "勉強時間は50〜100時間とする一次資料は見つからない。",
    "情報なし"
  ],
  [
    "学習時間：60時間",
    "約60時間"
  ],
  [
    "| **勉強時間** | 約50〜100時間 |",
    "50〜100時間"
  ],
  [
    "勉強時間の目安は約80時間。",
    "約80時間"
  ],
  [
    "勉強時間は100時間。学科試験は2時間。",
    "約100時間"
  ],
  [
    "学習時間：1時間40分",
    "情報なし"
  ],
  [
    "勉強時間：40時間\n\n学習時間：60時間",
    "情報なし"
  ]
];
const fixtureRoot=await fs.mkdtemp(path.join(os.tmpdir(),'shikaku-study-hours-'));
try {
  const docs=path.join(fixtureRoot,'docs','creative');
  await fs.mkdir(docs,{recursive:true});
  for (const [i,[body]] of hoursFixtures.entries()) {
    await fs.writeFile(path.join(docs,'fixture-'+i+'.md'),'# Fixture '+i+'\n\n'+body);
  }
  await fs.writeFile(path.join(docs,'explicit.md'),'---\nstudy_hours_min: 90\nstudy_hours_max: 120\n---\n\n# Explicit\n\n勉強時間は掲載しません。学科試験は1時間です。');
  await fs.writeFile(path.join(docs,'explicit-unknown.md'),'---\nstudy_hours_label: 情報なし\n---\n\n# Explicit unknown\n\n勉強時間：60時間');
  const generated=await qualificationIndexPlugin({siteDir:fixtureRoot}).loadContent();
  for (const [i,[,expected]] of hoursFixtures.entries()) {
    const row=generated.qualifications.find(item=>item.id==='creative/fixture-'+i);
    assert.equal(row?.studyHours.label,expected,'Study-hours fixture '+i);
  }
  assert.deepEqual(generated.qualifications.find(item=>item.id==='creative/explicit')?.studyHours,{min:90,max:120,label:'90〜120時間'});
  assert.deepEqual(generated.qualifications.find(item=>item.id==='creative/explicit-unknown')?.studyHours,{min:null,max:null,label:'情報なし'});
} finally {
  await fs.rm(fixtureRoot,{recursive:true,force:true});
}
console.log('Study-hours index regression: 2 real documents, 13 fixtures passed.');


const sitemapXml = await fs.readFile(path.join(BUILD, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((m) =>
  decodeXml(m[1].trim()),
);
if (!sitemapUrls.length) fail('sitemap.xml contains no URLs');

const sitemapSet = new Set(sitemapUrls);
// description はページ固有でなければならない。同一文言が複数ページに出ると
// 「どのページの説明か」が検索結果から分からなくなるため、公開URL全体で重複を禁じる。
const descriptionOwners = new Map();
for (const rawUrl of sitemapUrls) {
  const url = new URL(rawUrl);
  if (url.origin !== ORIGIN) fail('Unexpected sitemap origin: ' + rawUrl);
  if (!url.pathname.endsWith('/')) fail('Sitemap URL missing trailing slash: ' + rawUrl);
  const target = pageTarget(url.pathname);
  if (!(await exists(target))) {
    fail('Sitemap URL has no generated page: ' + rawUrl);
  }
  const sitemapHtml = await fs.readFile(target, 'utf8');
  const sitemapRobots = tags(sitemapHtml, 'meta')
    .filter((tag) => (tag.attrs.name || '').toLowerCase() === 'robots')
    .map((tag) => tag.attrs.content || '');
  if (sitemapRobots.some((value) => /\bnoindex\b/i.test(value))) {
    fail('Noindex page leaked into sitemap: ' + rawUrl);
  }

  const h1Count = tags(sitemapHtml, 'h1').length;
  if (h1Count !== 1) {
    fail('Expected exactly one h1 (' + h1Count + '): ' + rawUrl);
  }

  const description = tags(sitemapHtml, 'meta')
    .filter((tag) => (tag.attrs.name || '').toLowerCase() === 'description')
    .map((tag) => (tag.attrs.content || '').trim())
    .find((value) => value);
  if (!description) fail('Missing meta description: ' + rawUrl);
  const owner = descriptionOwners.get(description);
  if (owner) {
    fail('Duplicate meta description: ' + rawUrl + ' と ' + owner);
  } else {
    descriptionOwners.set(description, rawUrl);
  }

  const sitemapNodes = jsonLdNodes(sitemapHtml);
  if (!sitemapNodes.length) fail('Missing JSON-LD: ' + rawUrl);
}

const requiredInSitemap = [
  '/',
  '/qualifications/',
  '/docs/business/',
  '/docs/technology/',
  '/docs/legal-accounting/',
  '/docs/medical-welfare/',
  '/docs/safety-environment/',
  '/docs/creative/',
  '/docs/lifestyle/',
  '/docs/industry/',
  '/docs/technology/General/aws-cloud-practitioner/',
  '/docs/business/Marketing/seo-kentei-2kyuu/',
  '/docs/business/Marketing/hubspot-inbound-marketing/',
  '/blog/mos-qualification-guide/',
];
for (const pathname of requiredInSitemap) {
  if (!sitemapSet.has(ORIGIN + pathname)) {
    fail('Expected sitemap URL missing: ' + pathname);
  }
}
if (sitemapSet.has(ORIGIN + '/explore/')) {
  fail('/explore/ must not be in sitemap');
}

await verifyPage('/qualifications/', {
  indexable: true,
  schemaTypes: ['ItemList'],
});

const home = await verifyPage('/', {
  indexable: true,
  schemaTypes: ['WebSite', 'CollectionPage', 'ItemList'],
});
if (home.includes('/field/')) fail('Obsolete /field/ link leaked into homepage HTML');
if (home.includes('"SearchAction"') || home.includes("'SearchAction'")) {
  fail('Deprecated SearchAction leaked into homepage');
}

await verifyPage('/explore/', {noindex: true});

for (const pathname of [
  '/docs/creative/Media/gijutsu/butai-kikou-chousei-ginoushi-2kyuu/',
  '/docs/business/Marketing/seo-kentei-2kyuu/',
]) {
  const html=await verifyPage(pathname);
  const panel=html.match(/<aside\b[^>]*aria-label=["']資格の要点["'][^>]*>[\s\S]*?<\/aside>/)?.[0];
  if (!panel) fail('Missing qualification quick facts: '+pathname);
  if (panel.includes('勉強時間')) fail('Unsupported study hours in quick facts: '+pathname);
}


for (const pathname of [
  '/docs/business/',
  '/docs/technology/',
  '/docs/legal-accounting/',
  '/docs/medical-welfare/',
  '/docs/safety-environment/',
  '/docs/creative/',
  '/docs/lifestyle/',
  '/docs/industry/',
]) {
  await verifyPage(pathname, {
    indexable: true,
    schemaTypes: ['CollectionPage', 'ItemList'],
  });
}

for (const pathname of [
  '/docs/technology/General/aws-cloud-practitioner/',
  '/docs/business/Marketing/seo-kentei-2kyuu/',
  '/docs/business/Marketing/hubspot-inbound-marketing/',
]) {
  await verifyPage(pathname, {
    indexable: true,
    schemaTypes: ['WebPage', 'EducationalOccupationalCredential', 'BreadcrumbList'],
  });
}

await verifyPage('/docs/lifestyle/Culture/chiri-nouryoku-kentei-2kyuu/', {
  noindex: true,
  schemaTypes: ['WebPage', 'EducationalOccupationalCredential', 'BreadcrumbList'],
});
if (sitemapSet.has(ORIGIN + '/docs/lifestyle/Culture/chiri-nouryoku-kentei-2kyuu/')) {
  fail('Ended qualification must not be in sitemap');
}

const gitlabPath = '/docs/technology/Development/gitlab-certified-associate/';
if (!sitemapSet.has(ORIGIN + gitlabPath)) fail('Verified GitLab Fundamentals page missing from sitemap');
const gitlabHtml = await verifyPage(gitlabPath, {
  indexable: true,
  schemaTypes: ['WebPage', 'EducationalOccupationalCredential', 'BreadcrumbList'],
});
for (const term of ['Fundamentals Associate', '75分', '75％', '14日間', '150米ドル']) {
  if (!gitlabHtml.includes(term)) fail('GitLab current exam information missing: ' + term);
}

const mosBlog = await verifyPage('/blog/mos-qualification-guide/', {
  indexable: true,
  schemaTypes: ['BlogPosting'],
});
const blogImageMetas = tags(mosBlog, 'meta').filter((tag) =>
  ['og:image', 'twitter:image'].includes(
    (tag.attrs.property || tag.attrs.name || '').toLowerCase(),
  ),
);
for (const meta of blogImageMetas) {
  const target = assetTarget(meta.attrs.content);
  if (target && !(await exists(target))) {
    fail('Blog social image is missing: ' + meta.attrs.content);
  }
}

const htmlFiles = await walk(BUILD, (file) => file.endsWith('.html'));
for (const file of htmlFiles) {
  const html = await fs.readFile(file, 'utf8');
  for (const tag of tags(html, 'a')) {
    const href = tag.attrs.href;
    if (!href || !href.startsWith('/') || href.startsWith('//')) continue;

    const pathname = href.split(/[?#]/, 1)[0];
    if (!pathname || pathname === '/') continue;
    const target = pageTarget(pathname);
    if (!(await exists(target))) {
      fail(
        'Broken internal link: ' +
          path.relative(BUILD, file) +
          ' -> ' +
          href,
      );
    }
  }

  for (const tag of tags(html, 'meta')) {
    const key = (tag.attrs.property || tag.attrs.name || '').toLowerCase();
    if (!['og:image', 'twitter:image'].includes(key)) continue;
    const target = assetTarget(tag.attrs.content);
    if (target && !(await exists(target))) {
      fail(
        'Missing social image: ' +
          path.relative(BUILD, file) +
          ' -> ' +
          tag.attrs.content,
      );
    }
  }
}

console.log(
  'Built-site verification: OK (' +
    htmlFiles.length +
    ' HTML files, ' +
    sitemapUrls.length +
    ' sitemap URLs)',
);
