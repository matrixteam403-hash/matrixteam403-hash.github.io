#!/usr/bin/env node
/**
 * Collects the latest YouTube uploads and Instagram posts into data/feeds.json.
 *
 * Runs on plain Node (20+) with no dependencies: the built-in fetch, no API keys.
 * YouTube: the public channel Atom feed (https://www.youtube.com/feeds/videos.xml).
 * Instagram: the public web profile endpoint; if Instagram rejects the request from
 * the runner's IP, set the INSTAGRAM_RSS_URL repository variable to an RSS bridge for
 * the account and it is used instead. When both fail, the previous items are kept so a
 * blocked fetch never empties the page.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const OUTPUT_PATH = resolve('data/feeds.json');
const YOUTUBE_HANDLE = (process.env.YOUTUBE_HANDLE || 'matrixteam-403').trim();
const INSTAGRAM_USER = (process.env.INSTAGRAM_USER || 'matrixteam403').trim().replace(/^@/, '');
const INSTAGRAM_RSS_URL = (process.env.INSTAGRAM_RSS_URL || '').trim();
const YOUTUBE_CHANNEL_ID = (process.env.YOUTUBE_CHANNEL_ID || 'UCPBNyOb1QpN716QFinyCi7Q').trim();
const LIMIT = Math.min(Math.max(Number(process.env.FEED_LIMIT) || 4, 1), 12);
const TIMEOUT_MS = 20000;
const USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class HttpError extends Error {
  constructor(status, url) {
    super(`HTTP ${status} from ${new URL(url).host}`);
    this.status = status;
  }
}

async function requestOnce(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      headers: {
        'user-agent': USER_AGENT,
        'accept-language': 'en-US,en;q=0.9',
        accept: '*/*',
        cookie: 'CONSENT=YES+cb; SOCS=CAI',
        ...headers,
      },
      redirect: 'follow',
      signal: controller.signal,
    });
    if (!response.ok) throw new HttpError(response.status, url);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

// YouTube and the runner's egress IPs are flaky (503/429); retry those with a short backoff.
async function request(url, headers = {}, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await requestOnce(url, headers);
    } catch (error) {
      lastError = error;
      const retryable =
        !(error instanceof HttpError) || error.status === 429 || error.status >= 500;
      if (!retryable || attempt === attempts) throw error;
      await sleep(attempt * 1500);
    }
  }
  throw lastError;
}

function fromCodePoint(code) {
  // Invalid numeric entities (for example &#0; or a huge value) must not crash the run.
  try {
    return String.fromCodePoint(code);
  } catch {
    return '';
  }
}

function decodeEntities(value = '') {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, '&');
}

// Only plain web links are kept, so a malformed feed can never inject another scheme.
function isWebUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim());
}

function textOf(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  return match ? decodeEntities(match[1]).replace(/\s+/g, ' ').trim() : '';
}

function blocksOf(xml, tag) {
  const out = [];
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'g');
  let match;
  while ((match = re.exec(xml))) out.push(match[1]);
  return out;
}

function toIso(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

function cleanTitle(value, fallback) {
  const text = (value || '').replace(/\s+/g, ' ').trim();
  if (!text) return fallback;
  return text.length > 120 ? `${text.slice(0, 117).trimEnd()}…` : text;
}

async function resolveYoutubeChannelId(handle) {
  if (/^UC[\w-]{22}$/.test(handle)) return handle;
  const patterns = [
    /"channelId":"(UC[\w-]{22})"/,
    /"externalId":"(UC[\w-]{22})"/,
    /<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})">/,
  ];
  const pages = [`https://www.youtube.com/@${handle}`, `https://www.youtube.com/@${handle}/videos`];
  for (const page of pages) {
    try {
      const html = await request(page);
      for (const pattern of patterns) {
        const match = html.match(pattern);
        if (match) return match[1];
      }
    } catch (error) {
      console.warn(`channel lookup failed for ${page}: ${error.message}`);
    }
  }
  // The channel page is the flaky part; fall back to the known id for this handle.
  if (handle.toLowerCase() === 'matrixteam-403' && YOUTUBE_CHANNEL_ID) return YOUTUBE_CHANNEL_ID;
  throw new Error(`could not resolve a channel id for @${handle}`);
}

// YouTube's CDN hands out sharded hosts (i1…i9) that the page does not preconnect to;
// the canonical i.ytimg.com host serves the same images. hq720 is much sharper than
// the 480x360 hqdefault that the Atom feed links to; the page falls back on error.
function thumbnailFor(videoId, fallback) {
  if (videoId) return `https://i.ytimg.com/vi/${videoId}/hq720.jpg`;
  return (fallback || '').replace(/^https?:\/\/i\d+\.ytimg\.com\//, 'https://i.ytimg.com/');
}

async function fetchYoutube() {
  const channelId = await resolveYoutubeChannelId(YOUTUBE_HANDLE);
  const xml = await request(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
  // A consent page, an error page or a truncated body must not wipe the stored items.
  if (!/<feed[\s>]/.test(xml)) throw new Error('YouTube returned an unexpected response (not an Atom feed)');
  const entries = blocksOf(xml, 'entry').slice(0, LIMIT);
  const items = entries.map((entry) => {
    const videoId = textOf(entry, 'yt:videoId');
    const link = (entry.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/) || [])[1] || '';
    const thumbnail = (entry.match(/<media:thumbnail[^>]*url="([^"]+)"/) || [])[1] || '';
    return {
      id: videoId,
      title: cleanTitle(textOf(entry, 'title'), 'YouTube'),
              url: isWebUrl(link) ? link.trim() : (videoId ? `https://www.youtube.com/watch?v=${videoId}` : ''),
      thumbnail: thumbnailFor(videoId, thumbnail),
      published: toIso(textOf(entry, 'published')),
      kind: 'video',
    };
  });
  return items.filter((item) => isWebUrl(item.url));
}

function parseInstagramRss(xml) {
  if (!/<rss[\s>]|<feed[\s>]|<rdf:RDF[\s>]/i.test(xml)) throw new Error('Instagram bridge returned an unexpected response (not RSS/Atom)');
  return blocksOf(xml, 'item')
    .slice(0, LIMIT)
    .map((item) => {
      const link = textOf(item, 'link') || textOf(item, 'guid');
      const image =
        (item.match(/<media:content[^>]*url="([^"]+)"/) || [])[1] ||
        (item.match(/<enclosure[^>]*url="([^"]+)"/) || [])[1] ||
        (item.match(/<img[^>]*src="([^"]+)"/) || [])[1] ||
        '';
      return {
        id: (link.match(/\/p\/([\w-]+)/) || [])[1] || link,
        title: cleanTitle(textOf(item, 'title'), `@${INSTAGRAM_USER}`),
        url: link,
        thumbnail: decodeEntities(image),
        published: toIso(textOf(item, 'pubDate')),
        kind: 'reel',
      };
    })
    .filter((item) => isWebUrl(item.url));
}

async function fetchInstagram() {
  if (INSTAGRAM_RSS_URL) return parseInstagramRss(await request(INSTAGRAM_RSS_URL));

  const payload = await request(
    `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(INSTAGRAM_USER)}`,
    { accept: 'application/json', 'x-ig-app-id': '936619743392459' },
  );
  const nodes = JSON.parse(payload)?.data?.user?.edge_owner_to_timeline_media?.edges;
  if (!Array.isArray(nodes)) throw new Error('unexpected Instagram response');

  return nodes
    .slice(0, LIMIT)
    .map(({ node } = {}) => {
      if (!node) return null;
      const shortcode = node.shortcode || '';
      return {
        id: shortcode || String(node.id || ''),
        title: cleanTitle(node.edge_media_to_caption?.edges?.[0]?.node?.text, `@${INSTAGRAM_USER}`),
        url: shortcode
          ? `https://www.instagram.com/p/${shortcode}/`
          : `https://www.instagram.com/${INSTAGRAM_USER}/`,
        thumbnail: node.thumbnail_src || node.display_url || '',
        published: node.taken_at_timestamp
          ? new Date(node.taken_at_timestamp * 1000).toISOString()
          : '',
        kind: node.product_type === 'clips' ? 'reel' : node.is_video ? 'video' : 'post',
      };
    })
    .filter(Boolean);
}

async function readPrevious() {
  try {
    const parsed = JSON.parse(await readFile(OUTPUT_PATH, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

const previous = await readPrevious();
const next = {
  updated: previous.updated || null,
  status: { ...(previous.status || {}) },
  youtube: Array.isArray(previous.youtube) ? previous.youtube : [],
  instagram: Array.isArray(previous.instagram) ? previous.instagram : [],
};

for (const [key, load] of [
  ['youtube', fetchYoutube],
  ['instagram', fetchInstagram],
]) {
  try {
    const items = await load();
    // An empty-but-"ok" response (consent page, truncated feed, channel with
    // no uploads yet) must not wipe previously stored items.
    if (items.length === 0 && next[key].length > 0) {
      throw new Error('returned 0 items; keeping previous items');
    }
    next[key] = items;
    next.status[key] = `ok (${items.length})`;
    console.log(`${key}: ${items.length} item(s)`);
  } catch (error) {
    next.status[key] = `failed: ${error.message}`;
    console.warn(`${key}: keeping ${next[key].length} previous item(s) — ${error.message}`);
  }
}

const contentChanged =
  JSON.stringify(next.youtube) !== JSON.stringify(previous.youtube || []) ||
  JSON.stringify(next.instagram) !== JSON.stringify(previous.instagram || []);
if (contentChanged || !next.updated) next.updated = new Date().toISOString();

await mkdir(dirname(OUTPUT_PATH), { recursive: true });
await writeFile(OUTPUT_PATH, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
console.log(`${contentChanged ? 'wrote' : 'no new items in'} ${OUTPUT_PATH}`);
