import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const EPG_URL = 'http://epg.51zmt.top:8000/e.xml';
const MIN_CHANNELS = 50;

const UPSTREAM_LIVE_LISTS = [
  {
    name: 'vbskycn',
    url: 'https://raw.githubusercontent.com/vbskycn/iptv/master/tv/iptv4.m3u',
    fallbackGroup: '国内频道',
  },
  {
    name: 'YueChan',
    url: 'https://raw.githubusercontent.com/YueChan/Live/main/GNTV.m3u',
    fallbackGroup: '港台频道',
  },
  {
    name: 'ChinaIPTV',
    url: 'https://raw.githubusercontent.com/hujingguang/ChinaIPTV/main/cnTV_AutoUpdate.m3u8',
    fallbackGroup: '国内频道',
  },
];

const JUNK_REGEX =
  /🔞|成人|色情|伦理|无码|福利|直播间|美女|小姐|激情|午夜|18\+|porn|sex|xxx|av\b|更新说明|关注公众号|扫码|广告|提示/i;

const GROUP_PRIORITY = new Map([
  ['央视频道', 0],
  ['卫视频道', 1],
  ['港台频道', 2],
  ['港澳台', 2],
]);

function extractAttr(line, attr) {
  const re = new RegExp(`${attr}="([^"]*)"`, 'i');
  const m = line.match(re);
  return m ? m[1].trim() : '';
}

function normalizeGroup(group, fallback) {
  const g = (group || '').trim();
  if (!g) return fallback;
  if (/央视|cctv/i.test(g)) return '央视频道';
  if (/卫视/.test(g)) return '卫视频道';
  if (/港|台|港澳台|hk|tw/i.test(g)) return '港台频道';
  return g;
}

function isValidStreamUrl(url) {
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    const u = new URL(url);
    // Skip bracketed IPv6 literals since IPv6 is disabled on the TV
    if (u.hostname.startsWith('[') && u.hostname.endsWith(']')) return false;
    return Boolean(u.hostname);
  } catch {
    return false;
  }
}

function parseM3u(text, fallbackGroup) {
  const lines = text.split(/\r?\n/);
  const items = [];
  let pendingExtinf = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('#EXTINF')) {
      pendingExtinf = line;
      continue;
    }
    if (line.startsWith('#')) continue;

    if (pendingExtinf && isValidStreamUrl(line)) {
      const commaIdx = pendingExtinf.lastIndexOf(',');
      const title = (commaIdx >= 0 ? pendingExtinf.slice(commaIdx + 1) : '').trim();
      const tvgName = extractAttr(pendingExtinf, 'tvg-name');
      const tvgId = extractAttr(pendingExtinf, 'tvg-id');
      const tvgLogo = extractAttr(pendingExtinf, 'tvg-logo');
      const rawGroup = extractAttr(pendingExtinf, 'group-title');
      const group = normalizeGroup(rawGroup, fallbackGroup);
      const displayName = title || tvgName || '未知频道';

      if (!JUNK_REGEX.test(displayName) && !JUNK_REGEX.test(group) && !JUNK_REGEX.test(line)) {
        items.push({
          tvgName,
          tvgId,
          tvgLogo,
          group,
          title: displayName,
          url: line,
        });
      }
    }
    pendingExtinf = null;
  }

  return items;
}

function formatExtinf(ch) {
  const attrs = [];
  if (ch.tvgName) attrs.push(`tvg-name="${ch.tvgName.replace(/"/g, '')}"`);
  if (ch.tvgId) attrs.push(`tvg-id="${ch.tvgId.replace(/"/g, '')}"`);
  if (ch.tvgLogo) attrs.push(`tvg-logo="${ch.tvgLogo.replace(/"/g, '')}"`);
  attrs.push(`group-title="${ch.group.replace(/"/g, '')}"`);
  return `#EXTINF:-1 ${attrs.join(' ')},${ch.title}`;
}

async function main() {
  const allItems = [];
  for (const src of UPSTREAM_LIVE_LISTS) {
    try {
      const res = await fetch(src.url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        console.warn(`[warn] ${src.name} returned HTTP ${res.status}`);
        continue;
      }
      const text = await res.text();
      const parsed = parseM3u(text, src.fallbackGroup);
      console.log(`[info] ${src.name}: parsed ${parsed.length} IPv4/domain channels`);
      allItems.push(...parsed);
    } catch (err) {
      console.warn(`[warn] ${src.name} failed:`, err instanceof Error ? err.message : err);
    }
  }

  const seenUrls = new Set();
  const deduped = [];
  for (const item of allItems) {
    const key = item.url.trim();
    if (seenUrls.has(key)) continue;
    seenUrls.add(key);
    deduped.push(item);
  }

  console.log(`[info] Total deduplicated live channels: ${deduped.length}`);
  if (deduped.length < MIN_CHANNELS) {
    console.error(`[error] Only ${deduped.length} channels (< ${MIN_CHANNELS}); keeping existing live.m3u.`);
    process.exit(1);
  }

  deduped.sort((a, b) => {
    const pa = GROUP_PRIORITY.has(a.group) ? GROUP_PRIORITY.get(a.group) : 100;
    const pb = GROUP_PRIORITY.has(b.group) ? GROUP_PRIORITY.get(b.group) : 100;
    if (pa !== pb) return pa - pb;
    if (a.group !== b.group) return a.group.localeCompare(b.group, 'zh-CN');
    return 0;
  });

  const groupCounts = new Map();
  for (const ch of deduped) {
    groupCounts.set(ch.group, (groupCounts.get(ch.group) || 0) + 1);
  }
  console.log(
    '[info] Groups:',
    [...groupCounts.entries()].map(([g, c]) => `${g}=${c}`).join(', ')
  );

  const lines = [`#EXTM3U x-tvg-url="${EPG_URL}"`];
  for (const ch of deduped) {
    lines.push(formatExtinf(ch));
    lines.push(ch.url);
  }

  await fs.writeFile(path.join(ROOT, 'live.m3u'), lines.join('\n') + '\n', 'utf8');
  console.log(`[done] Wrote live.m3u (${deduped.length} channels)`);
}

main().catch((err) => {
  console.error('[fatal]', err);
  process.exit(1);
});
