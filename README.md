# Matrix Team — Official Links / پیوندهای رسمی

A bilingual Persian/English landing page for Matrix Team’s verified social channels and contact details. / صفحه‌ی دوزبانه‌ی فارسی و انگلیسی برای دسترسی به شبکه‌های اجتماعی و راه‌های ارتباط رسمی Matrix Team.

**Website / وب‌سایت:** https://matrixteam.cv/

## Official channels / شبکه‌های رسمی

- [YouTube](https://youtube.com/@matrixteam-403)
- [Instagram](https://www.instagram.com/matrixteam403/)
- [X / Twitter](https://x.com/MatrixTeam403)
- [Telegram](https://t.me/matrixteam403)
- [Email / ایمیل](mailto:matrixteam403@gmail.com)

## Latest videos and reels / تازه‌ترین ویدیوها و ریلزها

The page shows the newest YouTube uploads and Instagram posts read from `data/feeds.json`. That file is refreshed automatically by [`update-feeds.yml`](.github/workflows/update-feeds.yml) every six hours and on demand from the Actions tab, using [`scripts/update-feeds.mjs`](scripts/update-feeds.mjs) — no dependencies and no API keys.

- YouTube comes from the channel's public Atom feed. The workflow sets `YOUTUBE_CHANNEL_ID` for the channel; if the handle lookup fails, the script falls back to that id and retries temporary 5xx/429 errors. Thumbnails use `hq720` and fall back to `hqdefault` in the page if a video has no HD still.
- Instagram is tried from the public profile endpoint first. In practice Instagram answers anonymous requests from data-center IPs with a login wall or `429`, so set the repository variable `INSTAGRAM_RSS_URL` (Settings → Secrets and variables → Actions → Variables) to an RSS bridge for the account. Without it the Instagram group simply stays hidden.
- If both fail, the previous items are kept and the section stays hidden instead of showing broken cards.

بخش «تازه‌ترین‌ها» آخرین ویدیوهای یوتیوب و پست‌های اینستاگرام را از فایل `data/feeds.json` می‌خواند. این فایل با workflow `update-feeds.yml` هر شش ساعت (و با اجرای دستی از تب Actions) به‌روز می‌شود؛ اسکریپت `scripts/update-feeds.mjs` به هیچ وابستگی یا کلید API نیاز ندارد. یوتیوب از فید عمومی کانال خوانده می‌شود و بدون تنظیمات کار می‌کند. اینستاگرام درخواست ناشناس از IP سرورها را با دیوار لاگین یا خطای 429 رد می‌کند، پس برای ریلزها متغیر مخزن `INSTAGRAM_RSS_URL` را به یک پل RSS برای اکانت تنظیم کن؛ تا آن زمان آیتم‌های قبلی حفظ می‌شوند و بخش اینستاگرام خالی نمایش داده نمی‌شود.

## About / درباره

Built with plain HTML, CSS and JavaScript; no external fonts or runtime libraries. Includes a Persian/English switch with a saved preference, responsive layout, keyboard skip link, social-sharing image, structured metadata, `robots.txt` and `sitemap.xml`.

سایت با HTML، CSS و JavaScript ساده ساخته شده و به فونت یا کتابخانه‌ی بیرونی وابستگی ندارد. انتخاب زبان فارسی/انگلیسی ذخیره می‌شود و صفحه برای موبایل، دسترس‌پذیری و اشتراک‌گذاری لینک بهینه شده است.

To publish an update, commit the root files to the `main` branch; the pinned GitHub Actions workflow packages and deploys the static site. No access token belongs in the website source.
