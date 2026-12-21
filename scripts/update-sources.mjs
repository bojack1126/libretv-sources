import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const UPSTREAM_LISTS = [
  'https://raw.githubusercontent.com/hafrey1/LunaTV-config/main/jingjian.json',
];

const TEST_KEYWORD = '流浪地球';
const MAX_SOURCES = 28; // Safely under Cloudflare Workers Free Tier 50 subrequest limit
const MIN_SOURCES_TO_WRITE = 5;
const CONCURRENCY = 8;
const TIMEOUT_MS = 8000;
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const ADULT_REGEX =
  /🔞|成人|色情|福利|伦理|无码|有码|avzy|av\b|18\+|jin18|souav|baipiao|白嫖|杏吧|色猫|大地|香[蕉草]|美少女|细胞|huang|porn|sex|xxx|hentai|nsfw|madou|麻豆|91|丝袜|萝莉|人妻|嫩模|玉兔|森林|辣椒|番号|里番|h漫|鸡巴|操逼|淫|乱伦/i;

function cleanName(name) {
  return String(name || '')
    .replace(/^[\s🎬📺🎥🍿🎞️✨🔥⭐🌟•·\-–—_]+/gu, '')
    .replace(/[\s\-–—_]+$/gu, '')
    .trim();
}

function normalizeUrl(url) {
  return String(url || '')
    .trim()
    .replace(/\/+$/, '')
    .toLowerCase();
}

function isCleanCandidate(item, blacklistKeywords = []) {
  if (!item || item.isAdult === true) return false;
  const url = String(item.url || '').trim();
  if (!/^https?:\/\//i.test(url)) return false;
  const name = String(item.name || '');
  if (ADULT_REGEX.test(name) || ADULT_REGEX.test(url)) return false;
  if (blacklistKeywords.length > 0) {
    const hay = `${name} ${url}`.toLowerCase();
    if (blacklistKeywords.some((kw) => hay.includes(kw))) return false;
  }
  return true;
}

async function loadBlacklistKeywords() {
  try {
    const raw = JSON.parse(await fs.readFile(path.join(ROOT, 'blacklist.json'), 'utf8'));
    const list = Array.isArray(raw?.keywords) ? raw.keywords : [];
    return list.map((k) => String(k || '').trim().toLowerCase()).filter(Boolean);
  } catch {
    return [];
  }
}

async function fetchUpstreamCandidates() {
  const candidates = [];
  for (const listUrl of UPSTREAM_LISTS) {
    try {
      const res = await fetch(listUrl, {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        console.warn(`[warn] Upstream ${listUrl} returned HTTP ${res.status}`);
        continue;
      }
      const data = await res.json();
      if (data && typeof data.api_site === 'object' && data.api_site !== null) {
        for (const entry of Object.values(data.api_site)) {
          if (!entry || typeof entry !== 'object') continue;
          const item = {
            name: cleanName(entry.name),
            url: String(entry.api || '').trim().replace(/\/+$/, ''),
            detail: entry.detail ? String(entry.detail).trim().replace(/\/+$/, '') : undefined,
            isAdult: false,
          };
          if (item.name && isCleanCandidate(item)) candidates.push(item);
        }
      } else if (Array.isArray(data?.sources)) {
        for (const entry of data.sources) {
          const item = {
            name: cleanName(entry?.name),
            url: String(entry?.url || '').trim().replace(/\/+$/, ''),
            detail: entry?.detail ? String(entry.detail).trim().replace(/\/+$/, '') : undefined,
            isAdult: entry?.isAdult === true,
          };
          if (item.name && isCleanCandidate(item)) candidates.push(item);
        }
      }
      console.log(`[info] Loaded upstream ${listUrl}: accumulated ${candidates.length} entries`);
    } catch (err) {
      console.warn(`[warn] Failed fetching ${listUrl}:`, err instanceof Error ? err.message : err);
    }
  }
  return candidates;
}

function dedupeCandidates(items, blacklistKeywords = []) {
  const seen = new Set();
  const out = [];
  for (const raw of items) {
    if (!isCleanCandidate(raw, blacklistKeywords)) continue;
    const url = String(raw.url).trim().replace(/\/+$/, '');
    const key = normalizeUrl(url);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      name: cleanName(raw.name) || new URL(url).hostname,
      url,
      detail: raw.detail ? String(raw.detail).trim().replace(/\/+$/, '') : undefined,
      isAdult: false,
    });
  }
  return out;
}

async function testSource(source) {
  const sep = source.url.includes('?') ? '&' : '?';
  const testUrl = `${source.url}${sep}ac=videolist&wd=${encodeURIComponent(TEST_KEYWORD)}`;
  const start = Date.now();
  try {
    const res = await fetch(testUrl, {
      headers: {
        'User-Agent': UA,
        Accept: 'application/json, text/plain, */*',
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      return { ok: false, source, ms: Date.now() - start, reason: `HTTP ${res.status}` };
    }
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return { ok: false, source, ms: Date.now() - start, reason: 'Invalid JSON' };
    }
    const list = Array.isArray(data?.list) ? data.list : [];
    if (list.length === 0) {
      return { ok: false, source, ms: Date.now() - start, reason: 'Empty list' };
    }
    const hasM3u8 = list.some((v) => typeof v?.vod_play_url === 'string' && /\.m3u8/i.test(v.vod_play_url));
    if (!hasM3u8) {
      return { ok: false, source, ms: Date.now() - start, reason: 'No m3u8 URL' };
    }
    return { ok: true, source, ms: Date.now() - start, hits: list.length };
  } catch (err) {
    const reason = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    return { ok: false, source, ms: Date.now() - start, reason: reason.slice(0, 80) };
  }
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let idx = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (true) {
      const current = idx++;
      if (current >= items.length) break;
      results[current] = await fn(items[current]);
    }
  });
  await Promise.all(workers);
  return results;
}

function buildReadme({ updatedAt, totalTested, totalWorking, selected, repoSlug }) {
  const slug = repoSlug || 'bojack1126/libretv-sources';
  const rows = selected
    .map((s, i) => `| ${i + 1} | ${s.name} | \`${s.ms} ms\` | \`${s.url}\` |`)
    .join('\n');

  return `# LibreTV & FongMi 自动测活点播源

每周日北京时间 04:00 由 GitHub Actions 自动抓源、实测搜索与 m3u8 播放地址、按延迟排序，最多保留 **${MAX_SOURCES}** 个最快可用源（适配 Cloudflare Workers 免费版 50 次子请求上限）。

- **最近更新时间**：\`${updatedAt}\`
- **候选总数**：${totalTested}
- **实测通过**：${totalWorking}（保留前 ${selected.length} 个）

## 订阅地址

- **LibreTV（GitHub Raw）**：\`https://raw.githubusercontent.com/${slug}/main/sources.json\`
- **LibreTV（jsDelivr 国内加速）**：\`https://cdn.jsdelivr.net/gh/${slug}@main/sources.json\`
- **FongMi 影视 / TVBox（GitHub Raw）**：\`https://raw.githubusercontent.com/${slug}/main/fongmi.json\`
- **FongMi 影视 / TVBox（jsDelivr 国内加速）**：\`https://cdn.jsdelivr.net/gh/${slug}@main/fongmi.json\`
- **电视直播 M3U（mytv-android，GitHub Raw）**：\`https://raw.githubusercontent.com/${slug}/main/live.m3u\`
- **电视直播 M3U（mytv-android，jsDelivr 国内加速）**：\`https://cdn.jsdelivr.net/gh/${slug}@main/live.m3u\`

## 当前可用点播源（按延迟升序）

| # | 名称 | 延迟 | API 地址 |
| ---: | :--- | ---: | :--- |
${rows}
`;
}

async function main() {
  const seedPath = path.join(ROOT, 'seed-sources.json');
  const seed = JSON.parse(await fs.readFile(seedPath, 'utf8'));
  const seedSources = Array.isArray(seed.sources) ? seed.sources : [];
  const liveSources = Array.isArray(seed.liveSources) ? seed.liveSources : [];

  const blacklistKeywords = await loadBlacklistKeywords();
  if (blacklistKeywords.length > 0) {
    console.log(`[info] Loaded ${blacklistKeywords.length} blacklist keywords from blacklist.json`);
  }
  const upstream = await fetchUpstreamCandidates();
  const candidates = dedupeCandidates([...seedSources, ...upstream], blacklistKeywords);
  console.log(`[info] Testing ${candidates.length} deduplicated clean candidates (keyword="${TEST_KEYWORD}")...`);

  const results = await runPool(candidates, CONCURRENCY, testSource);
  const passing = results.filter((r) => r.ok).sort((a, b) => a.ms - b.ms);
  const failing = results.filter((r) => !r.ok);

  console.log(`[info] Passed: ${passing.length} / ${candidates.length} (failed: ${failing.length})`);
  for (const f of failing.slice(0, 15)) {
    console.log(`  [fail] ${f.source.name} (${f.source.url}) -> ${f.reason}`);
  }

  if (passing.length < MIN_SOURCES_TO_WRITE) {
    console.error(`[error] Only ${passing.length} sources passed (< ${MIN_SOURCES_TO_WRITE}); keeping existing output files.`);
    process.exit(1);
  }

  const selected = passing.slice(0, MAX_SOURCES).map((r, i) => ({
    key: `auto_${i}`,
    name: r.source.name,
    url: r.source.url,
    ...(r.source.detail ? { detail: r.source.detail } : {}),
    isAdult: false,
    ms: r.ms,
  }));

  const updatedAt = new Date().toISOString();
  const sourcesJson = {
    name: 'LibreTV 自动测活点播源',
    updatedAt,
    totalTested: candidates.length,
    totalWorking: passing.length,
    sources: selected,
  };

  const fongmiJson = {
    spider: '',
    wallpaper: '',
    sites: selected.map((s) => ({
      key: s.key,
      name: s.name,
      type: 1,
      api: s.url,
      searchable: 1,
      quickSearch: 1,
      filterable: 1,
    })),
    lives: liveSources.map((l, i) => ({
      name: l.name,
      type: 0,
      url: l.url,
      playerType: 1,
      key: `live_${i}`,
    })),
  };

  const readme = buildReadme({
    updatedAt,
    totalTested: candidates.length,
    totalWorking: passing.length,
    selected,
    repoSlug: process.env.GITHUB_REPOSITORY || 'bojack1126/libretv-sources',
  });

  await fs.writeFile(path.join(ROOT, 'sources.json'), JSON.stringify(sourcesJson, null, 2) + '\n', 'utf8');
  await fs.writeFile(path.join(ROOT, 'fongmi.json'), JSON.stringify(fongmiJson, null, 2) + '\n', 'utf8');
  await fs.writeFile(path.join(ROOT, 'README.md'), readme, 'utf8');
  console.log(`[done] Wrote sources.json (${selected.length} sources), fongmi.json, README.md`);
}

main().catch((err) => {
  console.error('[fatal]', err);
  process.exit(1);
});
