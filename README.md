# Matrix Team — Official Hub / صفحه‌ی رسمی Matrix Team

[![Live site](https://img.shields.io/badge/Live-site-0f766e?style=flat-square&logo=githubpages&logoColor=white)](https://matrixteam.cv/) [![Telegram](https://img.shields.io/badge/Telegram-matrixteam403-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/matrixteam403)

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
| `#top` | Hero | Name, short intro, main call-to-action, team numbers (9 sites, 10 repos, 4 channels). Right below it sits the **short page guide** (`.page-guide`): six compact links, numbered 00–05 like the section indices, that say in one line what each section holds and jump straight to it. Three columns on desktop, two on tablets, one on phones; hidden in print. |
| `#about` | About | Short, plain-language introduction (two short paragraphs), four stat cards with count-up, three value cards. |
| `#connect` | Connect | Four social cards and the email bar with a copy button. |
| `#projects` | Projects | Three content tracks (short video, Telegram community, X notes). On phones the title and description take the first row, with the index, tag and arrow in a second row. |
| `#latest` | Latest | Newest YouTube videos and Instagram reels from `data/feeds.json`. A platform filter (`همه` / `یوتیوب` / `اینستاگرام`) shows both lists or only one, with the number of items on each tab. Dates use the Persian calendar in Persian (`۲۷ آذر ۱۴۰۵`) and the Gregorian calendar in English, inside a machine-readable `<time>` element. A card without a thumbnail, or with an image that fails to load, keeps its 16:9 cover and shows a platform mark. When a feed has no items, a fallback card explains why: “nothing published yet” for a valid empty feed, or “auto-update unavailable” for a failed update. |
| `#websites` | Websites | The nine online projects on the `matrixteam.cv` domain, with a search box that filters the cards as you type and a short hint line that says what the search looks at (name, description or domain) and that `Esc` clears it. The nine cards arrive one after another (row by row, 65 ms apart) with a slightly longer, softer rise and a short lime line sweeping across the top of each card. On hover, an accent line sweeps across the top of the card and the site name and index turn lime. The short page guide items join the pointer-light cards, so the light follows the cursor on them too. |
| `#opensource` | GitHub | The ten public repositories, each with a short description, language, stars (with a star mark) and last update shown as small pills, plus a search box and a short hint line (name, description, language or stars; `Esc` clears). A sort row (`آخرین به‌روزرسانی` / `بیشترین ستاره` / `نام`) reorders the rows, and the choice is kept in the URL (`?sort=stars` or `?sort=name`; the default last-update order has no parameter). Next to it, a `فقط ۳۰ روز اخیر` / `Last 30 days` toggle keeps only repositories updated in the last 30 days. Below the list, a summary reads `۱۰ مخزن، ۲۲ ستاره در کل` / `10 repos, 22 stars in total`, a status line shows the last successful GitHub sync time and a `تازه‌سازی` / `Refresh` button that asks GitHub again. Rows cascade in one after another when they render, and on hover the name turns lime, the mark icon tilts and the star pill warms up. The static rows render first (with Persian calendar dates and Persian digits, so the no-JavaScript view matches the Persian page); the GitHub API refreshes them at idle time. |

The header quick-nav (`#about`, `#connect`, `#projects`, `#latest`, `#websites`, `#opensource`) highlights the section that is currently in view (and at once when a link is clicked, before the smooth scroll lands) and scrolls the active pill into view. On screens up to 960px it becomes a scrollable row of pills.

## Repository structure / ساختار مخزن

```
.
├── index.html                  # The whole site: HTML + CSS + JS, no build step, no external fonts
├── 404.html                    # Bilingual not-found page served by GitHub Pages for missing paths
├── data/feeds.json             # Cache of the latest YouTube / Instagram items (written by the workflow)
├── scripts/update-feeds.mjs    # Feed collector: Node 20+, no dependencies, no API keys
├── .github/workflows/
│   ├── pages.yml               # Publishes the root folder to GitHub Pages on every push to main
│   └── update-feeds.yml        # Refreshes data/feeds.json every 6 hours or on demand
├── .github/dependabot.yml      # Weekly updates for GitHub Actions pins
├── CNAME                       # Custom domain: matrixteam.cv
├── robots.txt                  # Allows all crawlers, points to the sitemap
├── sitemap.xml                 # Home page plus the nine project pages
├── og-card.png                 # 1200×630 social sharing image
└── README.md
```

## How it works / نحوه‌ی کار

### `index.html`

- **No dependencies.** Plain HTML, CSS and JavaScript. No external fonts, no runtime libraries, no cookies or analytics. The only third-party requests are YouTube thumbnails (`i.ytimg.com`) and the public GitHub API.
- **Language switch.** `فارسی / EN` toggles `lang` and `dir` on `<html>`, updates the text, `aria-label`s, meta description, Open Graph/Twitter tags and `og:locale`, and saves the choice in `localStorage` under `matrix-team-language`. The saved language and direction are applied in `<head>` before first paint, so the wrong direction never flashes. Browsers with the View Transitions API also cross-fade the switch; reduced-motion users get an instant swap.
- **Without JavaScript** all content stays visible: the reveal-on-scroll effect is opt-in through the `.js` class, both feeds have static fallback cards in the HTML, and the repository rows carry their current data.
- **Reveal on scroll.** Elements with `.reveal` fade and slide in through `IntersectionObserver`, with a short stagger between siblings. A 2.5 s safety timer only runs when the observer never reports at all, so sections below the fold still animate when the visitor scrolls to them.
- **Responsive hero.** The hero grid gives more room to the headline column (`1.2fr / 0.8fr`), and the English headline has its own smaller type scale (`clamp(30px, 4vw, 49px)`) so `Matrix Team — together.` stays inside its column. Below 800px the headline wraps normally and the art column hides; no width from 320 to 2560px clips the headline or lets it touch the art.
- **Motion and scroll UI.** Hero entrance and ambient glow, orbiting rings, an animated accent line on the about panel, a pulsing live-status dot, card hover lift, pointer light, icon micro-interactions, back-to-top button, a top scroll-progress bar and a sticky blurred top bar on desktop (≥ 961px). Repository rows cascade in with a 45 ms stagger (they replay when the GitHub API refreshes the list); on hover the repo name turns lime, the mark icon lifts and tilts, the description brightens and the star pill warms to amber. Feed platform tabs fade in their counts and press down when clicked; the active tab's count pops once when picked (off under `prefers-reduced-motion`). The brand link and the back-to-top button both scroll to the true page top, and the active quick-nav pill scrolls into view on narrow screens. Section reveals use a 0.7 s ease-out curve with a 65 ms sibling stagger and a slight blur that clears as they arrive; when a nav or guide link jumps to a section, the section title flashes in lime and settles back (`:target`), so the landing point is easy to see. The four stat numbers count up one after another (90 ms apart) and finish with a small pop; on hover a small arrow appears in the corner so the stat reads as a link. The hero chips cascade in one after another (70 ms apart) instead of landing together. The top bar slides in once on load (disabled under `prefers-reduced-motion`); the brand mark wobbles once a beat later and the official badge fades in after it. The language button pops once when the language switches. The sticky top bar keeps the same padding and negative margin in both states, so the brand and nav do not move when the bar turns solid; only the background, border and shadow fade in, and a thin lime-to-cyan accent line fades in under the bar once it is scrolled. Website cards get a top accent line and a lime name on hover. The nine website cards enter with a softer 0.8 s rise from `translateY(26px) scale(.965)` and each one runs a one-shot lime sweep across its top edge as it arrives (the reveal stagger now covers all nine cards, 65 ms apart). Switching the platform tabs in the latest section replays a short enter animation: the list fades and rises, and its cards follow with a 45 ms stagger. Scroll handlers run inside `requestAnimationFrame` and use passive listeners. Everything is disabled or reduced under `prefers-reduced-motion: reduce`, and the pointer light only runs for fine pointers.
- **RTL/LTR details.** External-link arrows are mirrored in Persian (`scaleX(-1)`) so they point outward (up-left) and up-right in English. Hover nudges follow the reading direction in both layouts.
- **Accessibility.** Skip link, visible `:focus-visible` outlines that keep each element's own shape (cards do not change corner radius when focused), landmarks (the short guide is a labelled `<nav>`), one `h1` with ordered headings, `aria-label`s on icon links, `aria-current="location"` on the active nav item, decorative indices hidden from screen readers, `lang="en"` on Latin brand and platform names inside the Persian page, a polite live region for copy feedback, and 40px+ touch targets on phones and tablets (quick-nav pills and footer links included). A `prefers-contrast: more` block raises muted text and border contrast.
- **Print.** A compact `@media print` block removes the chrome, backgrounds and motion so the page prints as readable text.
- **SEO and meta.** Canonical URL, Persian description, Open Graph and Twitter cards with image size/type/alt, `og-card.png`, `robots.txt`, `sitemap.xml`, and JSON-LD with `Organization` (logo, `sameAs`, `contactPoint`), `WebSite` and `WebPage`.
- **Hardening.** Only `http(s)` URLs from `data/feeds.json` are rendered, generated links use `rel="noopener noreferrer"`, thumbnails fall back from `hq720.jpg` to `hqdefault.jpg` once, and a still-broken image is replaced by the built-in cover placeholder (the card text stays). Missing or blocked feeds show the built-in fallback cards instead of empty space.

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt+L` | Switch between Persian and English (same as the `EN / فارسی` button). |
| `Alt+T` | Scroll back to the top of the page (same as the back-to-top button). |
| `/` | Focus the websites search box (the first search field). |

The shortcuts are ignored while typing in a form field or when Ctrl, Cmd or Shift is held. Both buttons also carry `aria-keyshortcuts` and the footer shows the hints. The two search boxes carry `aria-keyshortcuts="/"`; pressing `/` anywhere else scrolls the websites search into view and focuses it, and the hidden back-to-top button uses `visibility` so keyboard users never Tab onto an invisible control. The first Tab stop is the skip link to `#main-content`, and it sits above the top bar.

### Latest platform filter

The latest section has a small group of toggle buttons (`role="group"`, `aria-pressed`): `همه / All`, `یوتیوب / YouTube` and `اینستاگرام / Instagram`. Each tab shows a small count pill with the number of visible items in that feed (up to six per feed; empty feeds show `۰`). Picking a platform shows only that feed, including its fallback card when the feed is empty, and hides the other list with the `hidden` attribute. The choice stays in memory across a language switch, labels and counts follow the active language, and the tab group is hidden without JavaScript (and in print), because the buttons need JavaScript to work. A `تازه‌سازی فید` / `Refresh feed` button next to the tabs fetches `data/feeds.json` again with `cache: "no-store"`; while it runs it is disabled, sets `aria-busy` and its icon spins, and its label briefly reads “feed updated” or “fetch failed”. If the first load fails, the line under the section head says the feed file did not load and the fallback cards stay in place. Keyboard users can move between the tabs with the arrow keys (Right and Left follow the reading direction, so they swap in Persian), and Home and End jump to the first or last tab; Enter or Space activates the focused tab.

### Repository sort and GitHub sync

The GitHub section has three sort buttons (`role="group"`, `aria-pressed`): last update (default, newest first), most stars, then name (A–Z). Sorting reads the data already on each row (`time[data-repo-date]`, the star pill text with Persian or Latin digits, and the visible repo name), so it also orders the static rows before GitHub answers. The selected sort is written to the URL with `history.replaceState` (`?sort=stars`, `?sort=name`; the default removes the parameter) and is read back on load, so a shared or reloaded link keeps the same order. A search filter stays active through a sort change.

The `فقط ۳۰ روز اخیر` toggle (`#repoRecent`, `aria-pressed`) keeps only rows whose `time[data-repo-date]` is within 30 days of now (`dataset.recent = "1"`), computed from the GitHub dates on both the static rows and the API rows. It also writes `?recent=1` to the URL (removed when off) and is restored on load, like the sort and the search queries. It works together with search and sort: the live count shows `shown of total`, an empty result shows a dedicated message (“no repository was updated in the last 30 days”) when only the toggle is on, or the usual search message when a query is also active, and a GitHub refresh recomputes the flag for every row. The language switch updates the toggle label and the empty message.

The summary next to the `دیدن همه در گیت‌هاب` button counts the rows and adds up the star pills (Persian or Latin digits), so it reads `۱۰ مخزن، ۲۲ ستاره در کل` in Persian and `10 repos, 22 stars in total` in English, and it refreshes after a GitHub update. The status line shows the last successful sync time inside a `<time>` element, formatted in the Persian calendar in `fa` and in Gregorian time in `en` (stored per browser in `localStorage` under `matrix-team-repo-sync`). The `تازه‌سازی` / `Refresh` button fetches the GitHub API again with `cache: "no-store"`. While it runs it is disabled, sets `aria-busy`, and its icon spins. On success the rows, status and time update; on failure the status switches to “showing saved list” and the previous rows and last successful sync time stay. A language switch re-renders the sort labels, the sync line and the status.

### In-page search

The websites section and the GitHub section each have a search box (`#siteSearch`, `#repoSearch`) with a real `<label for>` (not a wrapping label, so the clear button is not inside it) and a short hint line under the bar (`aria-describedby`). Typing filters the cards in that list at once and hides the rest. Matching ignores case, the zero-width non-joiner, Arabic/Persian letter variants (ي/ی, ك/ک), Persian vs Latin digits (۱ or 1) and punctuation (including the Persian thousands separator `٬`), and it also looks at the card link and a small `data-search` alias list per repository, so `android` or `اندروید` both find the app detector in either language. While a query is active, a short live status shows `shown of total results`; when nothing matches, an empty message asks for another word, announced through `role="status"` and popping in as it appears. The hint line under each bar says in plain words what the search looks at and that `Esc` clears it, and it mentions the `/` shortcut that focuses the websites search; it follows the language switch and hides in print. The clear button (`×`), the native search clear and the Escape key reset the filter and return focus to the field; pressing Enter while a query is active scrolls to the first visible result. The clear button pops in when a query appears. All labels, placeholders, counts and the empty message follow the language switch, and a repository refresh from the GitHub API keeps the current filter. The filter only hides items in the current page; links and data do not change. The queries also live in the URL (`?q=` for websites, `?rq=` for repositories), written with `history.replaceState` as you type and read back on load, so a shared or reloaded link keeps the same filtered view. A sort change in the GitHub section keeps the active filter and its hidden rows.

### `404.html`

A small, self-contained, bilingual not-found page with the same colors, brand mark and typography. The card fades in once (off under `prefers-reduced-motion`), shows the requested path as plain text, and offers root-relative links back to the home page and the main sections (`#projects`, `#latest`, `#websites`, `#opensource`, `#connect`), so it also works on localhost and preview hosts. A “back to the previous page” button appears only when the tab has an earlier page (checked with the Navigation API entry index, with a referrer fallback), so a fresh tab that lands on the 404 directly does not show a dead button. It has a `prefers-contrast: more` block, a print style, and `noindex,follow` for search engines. GitHub Pages serves it for any missing path on `matrixteam.cv`.

### `data/feeds.json` and `scripts/update-feeds.mjs`

`update-feeds.yml` runs the collector every six hours (cron `23 */6 * * *`) and on manual dispatch from the Actions tab. It commits `data/feeds.json` only when the file changed, and that push triggers the Pages deploy.

```json
{
  "updated": "2026-12-20T00:00:00.000Z",
  "status": { "youtube": "ok (0)", "instagram": "failed: HTTP 429 from www.instagram.com" },
  "youtube": [{ "id": "…", "title": "…", "url": "https://www.youtube.com/watch?v=…", "thumbnail": "https://i.ytimg.com/vi/…/hq720.jpg", "published": "2026-12-20T00:00:00.000Z", "kind": "video" }],
  "instagram": [{ "id": "…", "title": "…", "url": "https://www.instagram.com/p/…/", "thumbnail": "https://…", "published": "2026-12-20T00:00:00.000Z", "kind": "reel" }]
}
```

- **YouTube:** the channel's public Atom feed (`https://www.youtube.com/feeds/videos.xml?channel_id=...`). The script first tries to resolve the channel id from `@matrixteam-403` and falls back to `YOUTUBE_CHANNEL_ID`. Thumbnails use `i.ytimg.com/vi/<id>/hq720.jpg`; the page falls back to `hqdefault.jpg` once if a video has no HD still. Entries without a plain `http(s)` URL are dropped.
- **Instagram:** the public web profile endpoint is tried first. Instagram answers anonymous requests from data-center IPs with a login wall or HTTP 429, so set the repository **variable** `INSTAGRAM_RSS_URL` (Settings → Secrets and variables → Actions → Variables) to an RSS bridge for the account. Without it the Instagram items stay empty and the page shows the fallback card. RSS/Atom items can take their link from `<link>` or `<guid>`.
- **Failure safety:** on a network error, non-2xx status, unexpected body (not an Atom feed / RSS), invalid entities or parse error, the previous items are kept and `status` records the reason. A valid feed with zero entries is stored as an empty list with status `ok (0)`; the page then shows its fallback card.

Current data notes (December 20, 2026):

- `youtube` is `[]` with status `ok (0)` because the channel currently has **no public uploads** (`@matrixteam-403` resolves to `UCPBNyOb1QpN716QFinyCi7Q`, and its Atom feed is valid but empty). This is not a script error.
- `instagram` is `[]` with status `failed: HTTP 429 from www.instagram.com` because Instagram blocks anonymous data-center requests. Set `INSTAGRAM_RSS_URL` to enable reels.
- The section is not hidden when both lists are empty; it shows clear fallback cards that link to the channel and profile. The card adds a short note from `status`: a valid empty feed (`ok (0)`) says nothing is published yet, and a failed update says auto-update is unavailable right now.
- The GitHub account has 12 public repositories: 10 non-fork repositories are listed on the page; the 2 forks are skipped on purpose. The `image-compressor` row was added from GitHub metadata on December 25, 2026.

## Local development / اجرای محلی

No install or build step is needed.

```bash
# 1. Serve the folder on http://localhost:8080
python3 -m http.server 8080
# or: npx serve -l 8080 .

# 2. Refresh the feed cache manually (no dependencies, Node 20+)
node scripts/update-feeds.mjs
# optional: FEED_LIMIT=6 YOUTUBE_HANDLE=matrixteam-403 node scripts/update-feeds.mjs

# 3. Check the script and inline JavaScript syntax
node --check scripts/update-feeds.mjs
```

Open the site at `http://localhost:8080/`. Test the language switch, the copy-email button, the feeds and the console; the GitHub API works from localhost but has a 60 requests/hour per-IP limit. To try the 404 page locally, open a path that does not exist such as `http://localhost:8080/missing-page` (a plain static server returns its own 404; GitHub Pages uses `404.html`).

## Quality checks / بررسی‌های کیفیت

Checks done on the current version (December 22, 2026, third heavy round):

- **Links:** every outbound link and every `matrixteam.cv` project page returned HTTP 200; `og-card.png`, `robots.txt`, `sitemap.xml` and `data/feeds.json` returned HTTP 200. All `target="_blank"` links carry `rel="noopener noreferrer"`.
- **Layout:** no horizontal overflow at 320, 360, 390, 414, 480, 560, 600, 768, 800, 900, 960, 961, 1024, 1280, 1440, 1920 and 2560 px in both languages. The hero headline stays inside its column at every one of those widths in both languages, with no clipping and no overlap with the art column. The brand link, hash links under the sticky bar and back-to-top land at the expected positions.
- **Console:** zero errors and zero warnings in Persian and English.
- **Feeds and failure states:** HTTP 500 and malformed JSON fall back to the fallback cards; a sample feed with a `javascript:` item drops that item; dates and titles re-render in both languages.
- **Accessibility and keyboard:** first Tab focuses the skip link and shows it; Enter moves focus to `main`; keyboard focus outlines preserve element shape; tap targets checked at 320px and 768px (none under 36px); no duplicate ids or unnamed links/buttons; no missing image `alt`; heading order `h1` → `h2` → `h3`; no low-contrast text found; all translation keys present in `fa` and `en`; reduced-motion mode shows all content with animations off and final stat numbers.
- **Interactions:** language switch keeps the scroll position; copy-email writes the address to the clipboard, shows a confirmation and resets after 2 s; `Alt+L` switches language and `Alt+T` scrolls to the top; deep links such as `#opensource` land 96px below the top (under the sticky bar) and set the active nav item; print mode hides the chrome and shows every reveal; higher-contrast mode raises muted colors; `hover: none` devices get a press effect on cards.
- **Search:** typing in `#siteSearch` filters the nine site cards (Persian and English text, and the domain); typing in `#repoSearch` filters the ten repository rows (name, description, language, stars, link and aliases); matching ignores ZWNJ, Arabic/Persian letter variants and Persian vs Latin digits (`VPN`, `vpn`, `۱۶۷۱`/`1,671` find the icon kit, `android`/`اندروید` find the app detector; `آ` and `ا` are treated as the same letter, so `ايكون` also finds the icon cards); the live count shows `shown of total` in Persian digits in `fa`; a query with no match shows the empty message and hides all items; the clear button and Escape reset the filter and refocus the field; switching the language keeps the filter and re-renders placeholders, count and empty text; a GitHub API refresh keeps the active filter; hidden items carry the `hidden` attribute so screen readers skip them.
- **Repo cards:** language, stars and last update render as pills; the star mark comes from CSS so it is not read out twice; the static descriptions match the translated ones. Rows use the `repo-in` cascade animation with a 45 ms stagger per row (replayed after the GitHub API refresh), and the animation is off under `prefers-reduced-motion` and in print. On hover (fine pointer) the repo name turns lime, the mark icon tilts, the description brightens and the star pill warms.
- **Repo sort, sync and refresh:** with a mocked GitHub list (alpha-kit 9 stars, zeta-tool 4, beta-app 1), `stars` orders alpha-kit → zeta-tool → beta-app, `name` orders alpha-kit → beta-app → zeta-tool, and `updated` removes `sort` from the URL; reloading with `?sort=name` sorts both the static rows and the refreshed rows; the sort buttons keep `aria-pressed` and `is-active` in sync; a search for `alpha` stays filtered when the sort changes and resets when cleared. With the API mocked to fail, the static rows sort by stars (iran-logo-kit first with 15 stars) and the status shows the saved list while the last sync time stays. A slow refresh sets `disabled`, `is-loading` and `aria-busy` while it runs, then updates the sync `<time>`; a failing refresh shows the saved-list status, keeps the sorted rows and the last sync time, and re-enables the button. Labels, status and sync time follow the language switch. The sort row and refresh button are hidden without JavaScript and in print.
- **Platform swap animation:** picking a hidden platform list adds `is-swapping` for about 0.6 s, the list and its cards run `feed-swap` / `feed-card-swap`, and the class is removed afterwards; re-picking the same tab does nothing; the animation is off under `prefers-reduced-motion` and in print.
- **Repo summary and 30-day filter:** the summary shows `۳ مخزن، ۱۴ ستاره در کل` for a mocked 3-repo, 14-star list and switches to `3 repos, 14 stars in total` in English, and `۱۰ مخزن، ۲۲ ستاره در کل` on the static rows. With rows updated 5, 10 and 40 days ago, the 30-day toggle keeps the first two and hides the 40-day row, the count shows `۲ از ۳ نتیجه`, and sort/search keep working with it; a refresh that makes the third repo recent brings the count to `۳ از ۳`; when all rows are older than 30 days the empty message says no repository was updated in the last 30 days (both languages) and the toggle brings all rows back; on the static rows with GitHub mocked to fail, 8 of 9 rows stay visible and `iranian-app-detector` (۲۷ آبان ۱۴۰۵) hides. The tools row is hidden without JavaScript and in print.
- **Website entrance:** the nine site cards get stagger values `0` to `8` and an `0.8s` transition; after they enter, each card's top line runs `site-arrive`; when the sweep ends, hover still shows the lime line (`opacity .9`) and lifts the card; under `prefers-reduced-motion` the sweep is `none` and the transition is `0s`.
- **Latest filter and search hints:** the three platform tabs show counts in Persian digits in `fa` and Latin digits in `en`; picking YouTube hides the Instagram list and sets `aria-pressed`/`is-active` on the right tab; picking Instagram does the reverse; picking All restores both; a mocked two-video, one-reel feed shows `۳ / ۲ / ۱` and renders only the chosen feed; switching the language keeps the selected tab, the hidden list and the counts; the tab group is hidden without JavaScript and in print. Both search inputs have a label wired with `for`, `aria-describedby` points to the visible hint line, and the clear button works and returns focus to the input.
- **Guide and copy:** the short guide has six links to the six sections, in the same order as the quick-nav and the section indices; titles and descriptions switch with the language; it collapses to one column at 560px without overflow; it is hidden in print; the guide numbers are decorative and hidden from screen readers.
- **Static rows without JavaScript:** after removing the `.js` class, repository dates show Persian calendar dates (`۲۹ آذر ۱۴۰۵`) and Persian digits on the Persian page, matching what the script renders.
- **Feeds:** a loading thumbnail renders with `alt`, `loading="lazy"` and `no-referrer`; a failing `hq720.jpg` is retried once as `hqdefault.jpg` and then replaced by the placeholder cover while the card text stays; an item with no thumbnail, or a `javascript:` thumbnail, gets the placeholder cover; feed dates render with the Persian calendar in `fa` and Gregorian in `en` inside `<time datetime>`; the empty fallback card shows the right note for `ok (0)` and for a failed status; the card title and date re-render in both languages.
- **Sticky bar and 404:** the brand and quick-nav keep the same x position at scroll 0 and scroll 120 px (no jump when `is-scrolled` turns on). The 404 page shows the path, all six root-relative links, hides the back button in a fresh tab and shows it after navigating from another page (the button returns to that page), and animates only when motion is allowed.
- **SEO:** valid JSON-LD, valid `sitemap.xml` and `data/feeds.json`, canonical and social tags present.
- **Live check:** GitHub Actions "Deploy Matrix Team site to GitHub Pages" succeeds for the latest commit and the live `index.html` matches the repository byte for byte.
- **Third heavy round (December 22, 2026):** invalid URL values fall back cleanly (`?sort=foo` → updated, `?feed=bar` → all, `?lang=de` → saved language); a whitespace-only `?q=` shows all cards and no clear button; switching language keeps the scroll position and the button focus; the copy button confirms and resets; with the GitHub API blocked, the nine static rows stay and the status shows the saved list; no horizontal overflow at 320/390/768/1440 px in both languages.
- **Second heavy round (December 22, 2026):** search now treats `آ` / `أ` / `إ` as `ا`, so `ايكون` and `آیکون` both find the icon cards; the search hints say `/` focuses the nearest search box in both languages; `?sort=stars&recent=1` restores the sort, the 30-day toggle and 8 visible rows on load; the quick-nav is a scrollable row on small screens, so no page overflow at 320/390 px in English either; feed-tab arrow keys follow the reading direction in `fa` and `en`, and Enter on the skip link moves focus to `main`.
- **Heavy debug round (December 22, 2026):** combined URL state works on load — `?recent=1&q=vpn&rq=android` restores both inputs, the 30-day toggle and the filters, and the 30-day filter now hides the old static row immediately instead of waiting for the GitHub fetch; each search box writes its own URL parameter, so typing in both boxes in quick succession keeps both `q` and `rq`; no horizontal overflow at 320, 390, 768 and 1440 px; first Tab focuses the skip link, `/` focuses the nearest search box, Escape clears and refocuses, Enter focuses the first visible result, and `Alt+T` returns to the top; the console is clean; a query with no match shows the empty message with a `۰ از ۸` count; the feed fallback notes distinguish an empty feed from a failed update; the feed and repo lists carry `aria-busy` during a manual refresh.

## Browser support / پشتیبانی مرورگر

- **Baseline:** current Chrome, Edge, Firefox and Safari on desktop and mobile. The page uses CSS `color-mix()`, `inset-inline` logical properties and `aspect-ratio`.
- **Progressive enhancements:** View Transitions for the language cross-fade, `IntersectionObserver` for reveal and scroll spy, `requestIdleCallback` for deferred data loading, and the Clipboard API (with an `execCommand` fallback for older or insecure contexts). If an enhancement is not supported, the page still works without it.
- **Reduced motion and contrast:** `prefers-reduced-motion: reduce` and `prefers-contrast: more` are respected.

## Deployment / انتشار

- Push to `main`. The pinned `pages.yml` workflow packs the repository root (without `.git` and `.github`) and deploys it with GitHub Pages. `CNAME` keeps the custom domain `matrixteam.cv`. `404.html` and `data/` are part of the artifact.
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
| A missing path shows the 404 page with a blank code box | The path was `/404.html` itself or the script was blocked | Normal on `/404.html`; the links still work. |
| Old content after deploy | GitHub Pages or browser cache | Wait for the Pages workflow to finish, then hard-refresh. |
| Horizontal scroll on a small phone | A very wide element was added | Check at 320px width with DevTools; the page must not exceed the viewport width. |
