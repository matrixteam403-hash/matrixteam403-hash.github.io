# Matrix Team — Official Hub / صفحه‌ی رسمی Matrix Team

A single-page, bilingual (Persian/English) hub for Matrix Team: who we are, our social channels, our online projects, our public GitHub repositories and our newest videos and reels. / صفحه‌ی تک‌صفحه‌ای و دوزبانه‌ی (فارسی/انگلیسی) Matrix Team: معرفی تیم، شبکه‌های اجتماعی، پروژه‌های آنلاین، مخزن‌های عمومی گیت‌هاب و تازه‌ترین ویدیوها و ریلزها.

**Live site / سایت زنده:** https://matrixteam.cv/
**Source / سورس:** https://github.com/matrixteam403-hash/matrixteam403-hash.github.io

## Official channels / شبکه‌های رسمی

| Channel | Link |
| --- | --- |
| YouTube | https://youtube.com/@matrixteam-403 |
| Instagram | https://www.instagram.com/matrixteam403/ |
| X / Twitter | https://x.com/MatrixTeam403 |
| Telegram | https://t.me/matrixteam403 |
| Email | mailto:matrixteam403@gmail.com |
| GitHub | https://github.com/matrixteam403-hash |

## Page sections / بخش‌های صفحه

| Anchor | Section | What it shows / چه چیزی نشان می‌دهد |
| --- | --- | --- |
| `#top` | Hero | Name, one-line intro, main call-to-action, team numbers (8 sites, 9 repos, 4 channels). |
| `#about` | About | Short introduction, four stat cards, three value cards. |
| `#connect` | Connect | Four social cards and the email bar with a copy button. |
| `#projects` | Projects | Three content tracks (short video, Telegram community, X notes). |
| `#latest` | Latest | Newest YouTube videos and Instagram reels from `data/feeds.json`; clear fallback cards when a feed has no items. |
| `#websites` | Websites | The eight online projects on the `matrixteam.cv` domain. |
| `#opensource` | GitHub | The nine public repositories with language, stars and last update. The static rows render first; GitHub API refreshes them at idle time. |

The header quick-nav (`#about`, `#connect`, `#projects`, `#latest`, `#websites`, `#opensource`) highlights the section that is currently in view. On screens up to 960px it becomes a scrollable row of pills.

## Repository structure / ساختار مخزن

```
.
├── index.html                  # The whole site: HTML + CSS + JS, no build step, no external fonts
├── data/feeds.json             # Cache of the latest YouTube / Instagram items (written by the workflow)
├── scripts/update-feeds.mjs    # Feed collector: Node 20+, no dependencies, no API keys
├── .github/workflows/
│   ├── pages.yml               # Publishes the root folder to GitHub Pages on every push to main
│   └── update-feeds.yml        # Refreshes data/feeds.json every 6 hours or on demand
├── .github/dependabot.yml      # Weekly updates for GitHub Actions pins
├── CNAME                       # Custom domain: matrixteam.cv
├── robots.txt                  # Allows all crawlers, points to the sitemap
├── sitemap.xml                 # Home page plus the eight project pages
├── og-card.png                 # 1200×630 social sharing image
└── README.md
```

## How it works / نحوه‌ی کار

### `index.html`

- **No dependencies.** Plain HTML, CSS and JavaScript. No external fonts, no runtime libraries, no cookies or analytics. The only third-party requests are YouTube thumbnails (`i.ytimg.com`) and the public GitHub API.
- **Language switch.** `فارسی / EN` toggles `lang` and `dir` on `<html>`, updates the text, `aria-label`s, meta description, Open Graph and Twitter tags, and saves the choice in `localStorage` under `matrix-team-language`. The saved language and direction are applied in `<head>` before first paint.
- **Without JavaScript** all content stays visible: the reveal-on-scroll effect is opt-in through the `.js` class, and both feeds have static fallback cards in the HTML.
- **Reveal on scroll.** Elements with `.reveal` fade and slide in through `IntersectionObserver`, with a short stagger between siblings. A 2.5 s safety timer shows everything even if the observer does not fire.
- **Motion.** Hero entrance, ambient glow, card hover lift, pointer light, icon micro-interactions, a top scroll-progress bar and a back-to-top button. All motion is disabled or reduced under `prefers-reduced-motion: reduce`.
- **Accessibility.** Skip link, visible `:focus-visible` outlines, landmark headings, `aria-label`s on icon links, a live region for copy feedback, and 40px+ touch targets on small screens.
- **SEO and meta.** Canonical URL, Persian description, Open Graph and Twitter cards, `og-card.png`, `robots.txt`, `sitemap.xml`, and JSON-LD (`Organization` + `WebSite`).

### `data/feeds.json` and `scripts/update-feeds.mjs`

`update-feeds.yml` runs the collector every six hours (cron `23 */6 * * *`) and on manual dispatch from the Actions tab. It commits `data/feeds.json` only when the file changed, and that push triggers the Pages deploy.

- **YouTube:** the channel's public Atom feed (`https://www.youtube.com/feeds/videos.xml?channel_id=...`). The script first tries to resolve the channel id from `@matrixteam-403` and falls back to `YOUTUBE_CHANNEL_ID`. Thumbnails use `i.ytimg.com/vi/<id>/hq720.jpg`; the page falls back to `hqdefault.jpg` once if a video has no HD still.
- **Instagram:** the public web profile endpoint is tried first. Instagram answers anonymous requests from data-center IPs with a login wall or HTTP 429, so set the repository **variable** `INSTAGRAM_RSS_URL` (Settings → Secrets and variables → Actions → Variables) to an RSS bridge for the account. Without it the Instagram items stay empty and the page shows the fallback card.
- **Failure safety:** on a network error, non-2xx status, unexpected body (not an Atom feed / RSS) or parse error, the previous items are kept and `status` records the reason. A valid feed with zero entries is stored as an empty list with status `ok (0)`; the page then shows its fallback card.

Current data notes (December 2026):

- `youtube` is `[]` with status `ok (0)` because the channel currently has **no public uploads** (`@MatrixTeam-403` resolves to `UCPBNyOb1QpN716QFinyCi7Q`, and its Atom feed is valid but empty). This is not a script error.
- `instagram` is `[]` with status `failed: HTTP 429 from www.instagram.com` because Instagram blocks anonymous data-center requests. Set `INSTAGRAM_RSS_URL` to enable reels.
- The section is not hidden when both lists are empty; it shows clear fallback cards that link to the channel and profile.

## Local development / اجرای محلی

No install or build step is needed.

```bash
# 1. Serve the folder on http://localhost:8080
python3 -m http.server 8080
# or: npx serve -l 8080 .

# 2. Refresh the feed cache manually (no dependencies, Node 20+)
node scripts/update-feeds.mjs
# optional: FEED_LIMIT=6 YOUTUBE_HANDLE=matrixteam-403 node scripts/update-feeds.mjs
```

Open the site at `http://localhost:8080/`. Test the language switch, the copy-email button, the feeds and the console; the GitHub API works from localhost but has a 60 requests/hour per-IP limit.

## Deployment / انتشار

- Push to `main`. The pinned `pages.yml` workflow packs the repository root (without `.git` and `.github`) and deploys it with GitHub Pages. `CNAME` keeps the custom domain `matrixteam.cv`.
- `update-feeds.yml` commits `data/feeds.json` on its schedule, which in turn triggers `pages.yml`.
- Do not put access tokens or secrets in this repository; the workflows use the built-in `GITHUB_TOKEN` with minimal permissions.

## Troubleshooting / عیب‌یابی

| Symptom | Cause | Fix |
| --- | --- | --- |
| “Latest” shows fallback cards | Feed list is empty or `data/feeds.json` failed to load | Run `node scripts/update-feeds.mjs` locally or dispatch **Refresh latest videos and reels** in Actions and read the log. |
| YouTube status `ok (0)` | The channel has no public videos | Publish a video on the channel, then re-run the workflow. |
| Instagram `failed: HTTP 429` | Instagram blocks anonymous data-center requests | Set the repository variable `INSTAGRAM_RSS_URL` to an RSS bridge for `matrixteam403`. |
| GitHub rows show “نمایش فهرست ذخیره‌شده” / “Showing saved list” | Public GitHub API rate limit or offline | The static rows stay visible; the status clears on the next load within the hourly limit. |
| Page looks left-to-right in Persian | A saved language preference | Press the `EN / فارسی` button; the choice is stored per browser. |
| Copy button says “کپی نشد” / “Copy failed” | Clipboard API blocked in an insecure context | Open the site over HTTPS or use the `mailto:` link. |
| Old content after deploy | GitHub Pages or browser cache | Wait for the Pages workflow to finish, then hard-refresh. |
| Horizontal scroll on a small phone | A very wide element was added | Check at 320px width with DevTools; the page must not exceed the viewport width. |
