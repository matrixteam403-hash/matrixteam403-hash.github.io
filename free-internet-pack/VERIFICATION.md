# گزارش بررسی (Verification)

تاریخ بررسی: ۱۰ دی ۱۴۰۵ (۲۰۲۶-۱۲-۳۱). هر مورد از صفحهٔ رسمی باز و خوانده شد.

## Psiphon
**تأییدشده:**
- Free Basic tier, ad-supported, reduced features, no account; Plus from $2.88/mo; 'free and without limits' where payment is restricted — https://psiphon.ca/en/index.html
- No account or email needed — https://psiphon.ca/en/index.html
- Android APK (Android 7.0+), iOS App Store (iOS 16+), Windows legacy build (Win 10/11); macOS 'Coming soon' — https://psiphon.ca/en/download.html
- Email fallback get@psiphon3.com — https://psiphon.ca/en/download.html
- Open source — https://github.com/Psiphon-Inc/psiphon

**تأیید نشده / نامطمئن:**
- Google Play listing id com.psiphon3.subscription seen only on a Google Play page (official page links to the developer page https://play.google.com/store/apps/developer?id=Psiphon+Inc.)
- Page meta description mentions '3-day free trial' (likely for Psiphon Plus); not explained on the page body
- needs_card: no card mentioned for Basic; inferred 'no' from 'free, no account'

## Lantern
**تأییدشده:**
- Free $0 forever, no sign-up, daily data allowance; Pro = unlimited bandwidth + server choice — https://lantern.io/pricing
- Platforms and direct links (Windows 10+, macOS 10.15+, iOS 15.6+, Android 7.0+, Linux .deb/.rpm/arm64) — https://lantern.io/download
- Alternative: APK https://s3.amazonaws.com/lantern.io/releases/production/latest/lantern-installer.apk, GitHub https://github.com/getlantern/lantern, email downloads@getlantern.org, Telegram bot @lantern_official_bot — https://lantern.io/download

**تأیید نشده / نامطمئن:**
- Exact size of the free daily data allowance is not stated on the official pages fetched
- needs_card: 'no' inferred from 'no sign-up required' on the free plan

## Cloudflare WARP (1.1.1.1)
**تأییدشده:**
- Free app; WARP+ paid larger network; download links for App Store, Google Play, macOS, Windows, Linux — https://one.one.one.one/
- WARP gives a Cloudflare IP that 'represents your approximate location'; WebRTC (camera/mic) traffic bypasses WARP; Windows client needs .NET Framework 4.7.2+ — https://developers.cloudflare.com/warp-client/known-issues-and-faq/

**تأیید نشده / نامطمئن:**
- needs_account: official pages fetched do not mention any sign-up; 'no' is not explicitly stated
- needs_card: not mentioned for the free app; 'no' inferred from 'free app'
- Whether WARP connects reliably from Iran is not stated by Cloudflare

## HotaruNet
**تأییدشده:**
- Free, open-source GPL-3.0, zero-config, no account registration; Android 7.0–15 APKs, Windows 10/11 x64 portable ZIP, Linux .deb and .tar.gz (v2.3.52) — https://github.com/OneForAllHub/HotaruNet
- Official website linked from repo About: https://oneforallhub.github.io/HotaruNet/
- Windows .exe may trigger SmartScreen 'Unknown publisher' warning — https://github.com/OneForAllHub/HotaruNet
- Releases page — https://github.com/OneForAllHub/HotaruNet/releases

**تأیید نشده / نامطمئن:**
- Website text «رایگان و بدون تبلیغ» seen in search excerpt of https://oneforallhub.github.io/HotaruNet; website itself not fetched directly
- No iOS or macOS build found on official sources
- Who operates the servers in its node feed is not stated

## Bridge
**تأییدشده:**
- Free, open-source (GPL-3.0), made for Iran; Windows 10/11 x64 and Android 7+; Free WARP no account; Firefox VPN needs free Mozilla account with monthly allowance; from Iran WARP usually exits in Iran; public configs from unknown operators — https://github.com/m4hdisa/Bridge-app
- Release 1.0.0 (2026-12-25): Windows Bridge.Setup.1.0.0.exe, Linux 0.2 AppImage/.deb, Android 0.7 — https://github.com/m4hdisa/Bridge-app/releases/tag/v1.0.0
- Official Telegram channel t.me/Bridge_solution linked from the repo

**تأیید نشده / نامطمئن:**
- IDENTITY: I could not confirm with full confidence that this is THE 'Bridge' app the user means. The best official source found is the developer's own GitHub (m4hdisa/Bridge-app + m4hdisa/Bridge-Android), which describes itself as anti-censorship 'made for Iran'. It is new (created ~Oct 2026, ~131 stars). No separate official website or app-store listing found.
- A copy exists at github.com/atarevals/Bridge-app (a fork/mirror) — not official; do not link it
- Bridge-Android README not fetched directly; Android 7+ taken from the Bridge-app README

## Windscribe
**تأییدشده:**
- 10 GB/mo with email, 2 GB without; 10 free countries; no credit card; a free account (username+password) is required, email optional; Pro $9/mo or $69/yr unlimited — https://windscribe.com/features/free-vpn
- Download page with Windows/macOS/Linux/Android/iOS tabs; Windows 10+ — https://windscribe.com/download
- Google Play listing com.windscribe.vpn (via windscribe.com/install/mobile/android) — https://play.google.com/store/apps/details?id=com.windscribe.vpn
- App Store listing id1129435228, iOS 15+, 'Starter: 10 GB a month on servers in 10 countries' (via windscribe.com/install/mobile/ios)
- Desktop apps open source — https://github.com/Windscribe/Desktop-App

**تأیید نشده / نامطمئن:**
- Direct macOS and Linux file URLs not extracted (download page uses tabs); the official download page URL is given instead
- Whether Windscribe connects from Iran is not stated; the free-vpn page only says it can 'bypass censorship'

## Orbot
**تأییدشده:**
- Free and open source; Android + iOS; offers Tor bridges for restricted networks; per-app routing on Android — https://orbot.app/en/
- Google Play, F-Droid (https://guardianproject.info/fdroid), App Store, direct APK https://guardianproject.info/releases/orbot-latest.apk, GitHub releases https://github.com/guardianproject/orbot/releases and https://github.com/guardianproject/orbot-ios/releases — https://orbot.app/en/download

**تأیید نشده / نامطمئن:**
- needs_account / needs_card: no sign-up or payment is mentioned anywhere; 'no' inferred
- Speed limitation is general Tor behaviour (3-hop routing stated on torproject.org desktop page), not an Orbot-specific official statement

## Snowflake (Tor)
**تأییدشده:**
- Snowflake embedded in Tor Browser (Desktop & Android) and Orbot (Android & iOS); browser addon is for volunteers, not for circumventing; disguises traffic as video/voice call via WebRTC — https://snowflake.torproject.org/
- Tor Browser desktop: Windows (i686/x86_64), macOS Universal, Linux x86_64/aarch64, version 16.0.4 — https://download.torproject.org/tor-browser-for-desktop/
- Tor Browser for Android and Tor VPN Beta (Android) download pages — https://www.torproject.org/download/
- Orbot free, App Store link — https://orbot.app/en/download

**تأیید نشده / نامطمئن:**
- Tor Browser for Android download page (https://download.torproject.org/tor-browser-for-android/) was linked from the official site but not fetched
- iOS access is only via Orbot (per snowflake.torproject.org); Tor Browser has no iOS build listed
- needs_account / needs_card: nothing about sign-up or payment is mentioned; 'no' inferred

## Outline
**تأییدشده:**
- Two products: Manager (desktop: Windows, Linux, macOS) sets up server; Client (Android, Windows, ChromeOS, iOS, macOS, Linux) connects with access key — https://getoutline.org/get-started/
- 'Many cloud providers offer plans for $5USD a month or less'; can use own Linux infrastructure — https://getoutline.org/get-started/
- Manager macOS download link Outline-Manager.dmg on s3 outline-releases — https://getoutline.org/get-started/
- Client iOS App Store link id1356178125 — https://getoutline.org/get-started/
- 'Outline is not a VPN'; access keys only from Outline Manager; 'open source and free to use' — https://getoutline.org/faq/
- Ownership moved to Outline Foundation (non-profit) in 2026; launched 2018 by Jigsaw — https://getoutline.org/faq/
- Google Play listing org.outline.android.client, developer 'Outline Foundation' — https://play.google.com/store/apps/details?id=org.outline.android.client
- Same App Store app lists Mac compatibility 'Requires macOS 13.5 or later' — https://apps.apple.com/us/app/outline-app/id1356178125

**تأیید نشده / نامطمئن:**
- Client Windows/Linux and Manager Windows/Linux URLs: same official s3 outline-releases bucket and return HTTP 200, but the get-started page renders those buttons via JavaScript so the exact link text was not seen in the fetched page
- Whether cloud providers require a card (not stated by Outline)

## v2rayNG
**تأییدشده:**
- 'A V2Ray client for Android, support Xray core and v2fly core'; GPL-3.0; download at https://github.com/2dust/v2rayNG/releases — https://github.com/2dust/v2rayNG
- Topics include vless, vmess, trojan, shadowsocks, socks5, xtls — https://github.com/2dust/v2rayNG
- Desktop version is a separate project v2rayN (https://github.com/2dust/v2rayN) — https://github.com/2dust/v2rayNG
- Release files are GPG-signed — https://github.com/2dust/v2rayNG
- Latest release tag 2.3.15 at time of check — https://github.com/2dust/v2rayNG/releases/tag/2.3.15

**تأیید نشده / نامطمئن:**
- Google Play availability (not linked from the official README, so left out)
- Official site v2rayng.2dust.link mirrors APKs but shows an older version (2.2.6) and a third-party 'Promotion' link, so not used as the download URL

## Hiddify
**تأییدشده:**
- 'free, open-source and ad-free proxy and VPN client for Android, iOS, Windows, macOS and Linux', built on sing-box — https://github.com/hiddify/hiddify-app
- Built-in free WARP and Psiphon profiles; ready rules for Iran — https://github.com/hiddify/hiddify-app
- Store links: Google Play app.hiddify.com, App Store id6596777532, Microsoft Store 9ndgwm32bnxk; direct release files — https://github.com/hiddify/hiddify-app and https://hiddify.com/app/How-to-install-Hiddify-app/
- Requirements: Android 7.0+, iOS 15.5+, Windows 10 1809+/11 64-bit, macOS 13+, 64-bit Linux; no Windows 7/8 — https://hiddify.com/app/How-to-install-Hiddify-app/
- App Store not available in every country — https://hiddify.com/app/How-to-install-Hiddify-app/

## Streisand
**تأییدشده:**
- Price 'Free'; developer ARCADIA ODYSSEY INC. — https://apps.apple.com/us/app/streisand/id6450534064
- 'this application does not offer VPN services for sale. You need to create or purchase your own servers.' — https://apps.apple.com/us/app/streisand/id6450534064
- Protocols: VLESS(Reality), VMess, Trojan, Shadowsocks, Socks, SSH, Hysteria(V2), Wireguard; version 1.7.1 notes 'TUIC removed' — https://apps.apple.com/us/app/streisand/id6450534064
- Compatibility: iOS/iPadOS 15.0+, Mac with macOS 12.0+ and Apple M1 or later, visionOS 1.0+ — https://apps.apple.com/us/app/streisand/id6450534064
- App Privacy: 'Data Not Collected' (developer-declared, not verified by Apple) — https://apps.apple.com/us/app/streisand/id6450534064

**تأیید نشده / نامطمئن:**
- Availability in the Iranian App Store region (not stated on listing)
- Developer website streisand.pages.dev not checked; streisandapp.com seen in search but not confirmed as official, so the App Store listing is used as official_site

## AmneziaVPN
**تأییدشده:**
- Amnezia Free: $0/month, access to Instagram, Facebook, X etc. 'but no YouTube', 'Speed limited up to 8 Mbps', 'No location selection' — https://amnezia.org/en
- 'Is AmneziaVPN a free app? Yes, the app itself is completely free'; Premium paid; Self-hosted needs a VPS — https://amnezia.org/en
- Amnezia Premium 'from $3.50/month' — https://amnezia.org/en
- Amnezia Free: 'Completely free', 'No registration required', 'Ad-free'; only specific websites go through VPN — https://amnezia.org/en/free
- Download page lists Windows, macOS, iOS, Android, Linux, GitHub; links Google Play org.amnezia.vpn and App Store id1600529900 — https://amnezia.org/en/downloads
- GitHub releases latest 5.1.1.10 include windows_x64.exe, macos_x64.pkg, linux_x64.run, Android APKs — https://github.com/amnezia-vpn/amnezia-client/releases/tag/5.1.1.10
- Security audits by 7ASecurity in 2022, 2024, 2025 (as stated by Amnezia) — https://amnezia.org/en

**تأیید نشده / نامطمئن:**
- Whether Amnezia Free currently covers Iran specifically (site says 'specific websites in your region' and asks users to write if their region is missing)
- Direct per-OS installer URLs on amnezia.org (buttons are script-rendered); GitHub releases page used instead
- macOS GitHub build is labeled x64; Apple Silicon support not confirmed

## Briar
**تأییدشده:**
- Android از Google Play، F-Droid و APK مستقیم – https://briarproject.org/download-briar/
- همگام‌سازی با بلوتوث، وای‌فای یا کارت حافظه هنگام قطعی اینترنت و Tor هنگام وصل بودن – https://briarproject.org/how-it-works/
- بدون سرور مرکزی، رمزنگاری سرتاسری – https://briarproject.org/how-it-works/
- Briar Desktop 0.6.5-beta (20 Feb 2026) برای Windows/macOS/Linux؛ دسکتاپ بلوتوث ندارد – https://briarproject.org/download-briar-desktop/
- متن‌باز – https://briarproject.org/download-briar/

**تأیید نشده / نامطمئن:**
- نیاز نداشتن به شماره تلفن یا ایمیل (فقط پروفایل محلی با نام مستعار و رمز) – در صفحات خوانده‌شده صریحاً نیامده بود
- برد دقیق بلوتوث/وای‌فای

## bitchat
**تأییدشده:**
- مش بلوتوث بدون اینترنت، بدون سرور و بدون شماره تلفن – https://bitchat.free/
- iOS 16+ / macOS 13+ در App Store با نام bitchat mesh؛ Android 8+ در Play و APK در GitHub – https://bitchat.free/
- حداکثر ۷ پرش رله؛ Nostr برای ارتباط اینترنتی؛ بدون حساب – https://github.com/permissionlesstech/bitchat
- public domain – https://bitchat.free/ و https://github.com/permissionlesstech/bitchat
- README: فقط از App Store نصب کنید یا از سورس تأییدشده بسازید – https://github.com/permissionlesstech/bitchat

**تأیید نشده / نامطمئن:**
- برد دقیق هر پرش بلوتوث (معمولاً ده‌ها متر، ولی در سایت رسمی عددی ذکر نشده)
- ارتباط پروژه با جک دورسی در صفحات رسمی خوانده‌شده نیامده بود (فقط permissionlesstech)

## Bridgefy
**تأییدشده:**
- برد حدود ۱۰۰ متر / ۳۳۰ فوت و پرش پیام از گوشی دیگر کاربران – https://bridgefy.me/
- بار اول اینترنت لازم است؛ بعد از آن نه – https://bridgefy.me/ و https://apps.apple.com/us/app/bridgefy/id975776347
- ورود (log in) در اولین اجرا لازم است – https://apps.apple.com/us/app/bridgefy/id975776347
- Free + In‑App Purchases (قیمت‌ها بالا) – https://apps.apple.com/us/app/bridgefy/id975776347
- پروتکل Signal برای رمزنگاری؛ Broadcast برای همه اطرافیان قابل‌دیدن است – https://bridgefy.me/
- iOS 16.6+ ؛ فارسی در زبان‌های برنامه – https://apps.apple.com/us/app/bridgefy/id975776347

**تأیید نشده / نامطمئن:**
- روش ورود (حساب Google یا Apple) فقط در نظرات کاربران App Store آمده، نه در متن رسمی
- قیمت‌های خرید درون‌برنامه‌ای در Google Play بررسی نشد

## Berty
**تأییدشده:**
- بدون نیاز به شماره تلفن یا ایمیل؛ بدون اینترنت با BLE و mDNS؛ رایگان و متن‌باز – https://github.com/berty/berty
- هشدار: هنوز در توسعه فعال، نباید برای داده حساس استفاده شود – https://github.com/berty/berty
- ممیزی نشده (Play listing: hasn't been audited yet)؛ Free Forever؛ آخرین به‌روزرسانی Jun 30, 2026 – https://play.google.com/store/apps/details?id=tech.berty.android
- Berty is NOT war-ready (yet): ممیزی نشده، مصرف باتری بالا – https://berty.tech/blog/berty-not-war-ready/
- لینک App Store از README رسمی – https://github.com/berty/berty

**تأیید نشده / نامطمئن:**
- صفحه App Store مستقیم باز نشد (لینک از README رسمی گرفته شد)
- برد بلوتوث

## qaul
**تأییدشده:**
- مستقل از اینترنت، ارتباط از طریق وای‌فای محلی یا وای‌فای اشتراکی گوشی، چت رمزنگاری‌شده سرتاسری، فایل و عکس – https://qaul.net/
- We are testing qaul؛ لینک‌های Android/APK/TestFlight/Windows/macOS/Snap – https://qaul.net/
- نام کاربری دلخواه، بدون اطلاعات شخصی؛ اتصال از Wifi، Bluetooth یا اینترنت؛ ذخیره و تحویل بعدی پیام – https://qaul.net/tutorials/user-documentation

**تأیید نشده / نامطمئن:**
- برد اتصال
- اینکه بلوتوث روی همه پلتفرم‌ها (مثلاً دسکتاپ) فعال باشد

## Manyverse
**تأییدشده:**
- رایگان، متن‌باز، بدون ثبت‌نام؛ همگام‌سازی با وای‌فای محلی یا اینترنت؛ پیام خصوصی تا ۷ نفر؛ Beta – https://www.manyver.se/
- آخرین نسخه 0.2310.9-beta و لینک‌های همه پلتفرم‌ها – https://www.manyver.se/download
- خروج سازنده اصلی (André Staltz) – https://www.manyver.se/blog/2024-04-05
- «Personally I will not do any more work on Manyverse… no one else is planning to either» – https://www.manyver.se/blog/2024-07-03

**تأیید نشده / نامطمئن:**
- همگام‌سازی بلوتوث در نسخه فعلی (فقط در پست سال ۲۰۱۹ اعلام شده: https://www.manyver.se/blog/bluetooth-sync؛ صفحه اصلی فعلی فقط Wi‑Fi و سرورها را ذکر می‌کند)
- کلمه رسمی «discontinued» استفاده نشده؛ فقط اعلام توقف کار
- Google Play (se.manyver) and App Store (id1492321617) listings return 404 on 2026-12-31; replaced with official GitHub APK.

## Meshtastic
**تأییدشده:**
- استفاده از رادیوهای LoRa ارزان برای ارتباط برد بلند خارج از شبکه؛ رکورد ۳۵۴ کیلومتر؛ هر دستگاه فقط یک کاربر هم‌زمان – https://meshtastic.org/docs/introduction/
- اپ‌ها: Android (Play/F-Droid/GitHub)، Desktop برای Windows/macOS (Apple silicon)/Linux، Apple (iOS/macOS…)، Web Client؛ اتصال از Bluetooth/USB/شبکه – https://meshtastic.org/docs/software/
- متن‌باز و جامعه‌محور – https://meshtastic.org/docs/introduction/

**تأیید نشده / نامطمئن:**
- نیاز نداشتن به حساب کاربری (در صفحات خوانده‌شده صریحاً نیامده)
- قیمت سخت‌افزار
- مجاز بودن باند فرکانسی LoRa در ایران

## Meshenger
**تأییدشده:**
- تماس صوتی و تصویری بدون حساب و بدون اینترنت با اسکن QR؛ رمزنگاری‌شده؛ بدون سرور – https://github.com/meshenger-app/meshenger-android
- محدودیت‌ها: تماس از پشت فایروال/NAT ممکن نیست؛ تغییر IP نیاز به به‌روزرسانی دستی – https://github.com/meshenger-app/meshenger-android
- دانلود از F-Droid، GitHub و Google Play – https://github.com/meshenger-app/meshenger-android
- پیام نمی‌فرستد و مش نمی‌کند (FAQ رسمی) – https://github.com/meshenger-app/meshenger-android/blob/master/docs/faq.md

**تأیید نشده / نامطمئن:**
- سایت اختصاصی جداگانه ندارد؛ مخزن GitHub به‌عنوان منبع رسمی در نظر گرفته شد
- شماره آخرین نسخه (4.4.8) فقط از خلاصه جستجوی صفحه Releases دیده شد

