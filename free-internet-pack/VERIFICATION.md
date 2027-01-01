# گزارش بررسی (Verification)

تاریخ بررسی: ۱۰ و ۱۱ دی ۱۴۰۵ (۲۰۲۶-۱۲-۳۱ و ۲۰۲۷-۰۱-۰۱). هر مورد از صفحهٔ رسمی باز و خوانده شد.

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

## Tor Browser
**تأییدشده:**
- Download page: Desktop (Windows/macOS/Linux) + Android; stable 16.0.4 — https://download.torproject.org/tor-browser-for-desktop/
- Android on Google Play + APKs; no iOS version, Onion Browser suggested — https://download.torproject.org/tor-browser-for-android/
- Iran guidance: GetTor bot/email, Connection Assist pick 'Iran', WebTunnel then obfs4 then Snowflake then dnstt/Orbot; bridges.torproject.org blocked in Iran — https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/
- Entering bridges on desktop/Android — https://support.torproject.org/tor-browser/circumvention/using-bridges/

**تأیید نشده / نامطمئن:**
- Minimum OS versions not stated on the download pages.

## Proton VPN (Free)
**تأییدشده:**
- Free plan: 1 device, no ads, no logs, 'Unlimited and free forever', Stealth protocol included — https://protonvpn.com/free-vpn
- Free plan: 'No credit card required', 1 device, medium VPN speed, servers in 10 countries (randomly selected); no time/speed/data limits — https://protonvpn.com/free-vpn/free-vs-paid
- Signup needs a non-Proton recovery email; free countries: NL, JP, RO, PL, NO, CH, SG, MX, CA, US — https://protonvpn.com/support/how-to-create-free-vpn-account
- Google Play / App Store links taken from official page — https://protonvpn.com/free-vpn

**تأیید نشده / نامطمئن:**
- Minimum OS versions not fetched.
- Whether Proton signup/site is reachable from inside Iran not checked.

## Oblivion
**تأییدشده:**
- Latest release v8, 2026-09-08, asset oblivion-v8-signed.apk only — https://github.com/bepass-org/oblivion/releases/tag/v8
- README: 'Unofficial Warp Client', download from Releases, launch and hit the switch; Android runs as VPN, no root; Persian & English; Gool, Psiphon/Tor options — https://github.com/bepass-org/oblivion
- minSdk = 24 — https://github.com/bepass-org/oblivion/blob/main/android/app/build.gradle.kts

**تأیید نشده / نامطمئن:**
- README mentions Windows/Linux builds, but the latest release has only the Android APK, so desktop is not listed.

## Karing
**تأییدشده:**
- Free on all platforms; quickstart steps; system requirements iOS>=15, macOS>=12, Android>=8, Windows>=10 — https://karing.app/en/quickstart
- Latest release v1.2.29.3212 (2026-12-24) with Android APK, Windows exe/zip, macOS dmg/pkg, Linux AppImage/deb/rpm — https://github.com/KaringX/karing/releases/tag/v1.2.29.3212
- App Store: Free, iOS 15+, macOS 12+, tvOS 17+ — https://apps.apple.com/us/app/karing/id6472431552

**تأیید نشده / نامطمئن:**
- App Store listing says 'Contains Advertising' while the 1.2.14 changelog says 'Removed Google ads' — current ad status unclear.
- GitHub README and docs contain promotions/referral links for paid providers; not included here.

## Clash Verge Rev
**تأییدشده:**
- Latest release v2.6.0 (2026-12-15) with Windows setup exe, macOS dmg, Linux deb/rpm — https://github.com/clash-verge-rev/clash-verge-rev/releases/tag/v2.6.0
- Supports Windows (x64/x86), Linux (x64/arm64), macOS 11+; GUI built on Tauri, Mihomo core — https://github.com/clash-verge-rev/clash-verge-rev
- Quickstart: import subscription, pick node & mode, enable system proxy or Tun — https://www.clashverge.dev/guide/quickstart.html

**تأیید نشده / نامطمئن:**
- Minimum Windows version not stated.
- Official README/docs carry paid-provider promotions with referral links; not included.

## sing-box (SFA / SFI / SFM)
**تأییدشده:**
- Official graphical clients: Android, iOS/macOS/tvOS, Windows, Linux — https://sing-box.sagernet.org/en/docs/clients/
- SFA: Android 5.0+, Play Store / GitHub Releases / F-Droid — https://sing-box.sagernet.org/en/docs/clients/android/
- SFI/SFM: iOS 15+/macOS 13+, App Store link; needs Apple account outside mainland China; macOS standalone via GitHub/Homebrew — https://sing-box.sagernet.org/en/docs/clients/apple/
- Desktop: Windows 10 2004+ and Linux, GitHub Releases — https://sing-box.sagernet.org/en/docs/clients/desktop/
- Latest release v1.14.13 (2026-12-31) includes SFA apk, SFM pkg, SFW exe, SFL deb/rpm — https://github.com/SagerNet/sing-box/releases/tag/v1.14.13

**تأیید نشده / نامطمئن:**
- Exact in-app button names (Profiles/Dashboard) taken from general app layout, not from a fetched step-by-step official guide.

## V2Box
**تأییدشده:**
- Free, iPhone/iPad/Mac, requires iOS 15.0+ / macOS 12.0+, 'Contains Advertising', 'no need to log in and register', supports custom servers (vless/vmess/trojan/hysteria2/SSH/WireGuard…), Persian UI, latest 10.2.1 (2026-11-30), seller techlaim — https://apps.apple.com/us/app/v2box-v2ray-client/id6446814690

**تأیید نشده / نامطمئن:**
- No official website/docs with setup steps fetched; setup steps are generic for the app's import flow, not from official docs.
- Developer website hexasoftware.dev not fetched.

## MahsaNG
**تأییدشده:**
- README: v2rayNG client 'aimed to provide free vpn for everyone'; donated configs redistributed; parts of source closed — https://github.com/GFW-knocker/MahsaNG
- Latest release v19 (2026-11-29) with arm64/armv7/universal/x86 APKs — https://github.com/GFW-knocker/MahsaNG/releases/tag/v19-(1405-9-7)
- Google Play listing by Holistic Resilience, 5M+ downloads, updated 2026-11-30, uses third-party configs donated via Mahsa Server — https://play.google.com/store/apps/details?id=com.MahsaNet.MahsaNG
- minSdkVersion 21 — https://github.com/GFW-knocker/MahsaNG/blob/master/V2rayNG/app/build.gradle

**تأیید نشده / نامطمئن:**
- Exact button names in setup steps not taken from an official guide.
- Whether ads are shown in the app not confirmed (README mentions an ads service for providers).

## Throne (جانشین NekoRay)
**تأییدشده:**
- Latest release 1.5.1 (2027-01-01) with Windows installer/zip, macOS zip, Linux deb/rpm/zip — https://github.com/throneproj/Throne/releases/tag/1.5.1
- Qt desktop client powered by sing-box; system proxy or Tun; macOS unsigned needs xattr quarantine removal — https://github.com/throneproj/Throne
- Install requirements: Windows 7 SP1+, macOS 11+, glibc 2.28+ — https://throneproj.github.io/get_started/installation/

**تأیید نشده / نامطمئن:**
- Docs mention an Android install page; not verified, so Android not listed.
- In-app menu names for adding a subscription not fetched from the quick-start page.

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

## Jami
**تأییدشده:**
- Users on the same local network can communicate with Jami even if disconnected from the internet; no personal info needed for account — https://jami.net/
- Can use Jami in a LAN without Internet: enable 'Local peer discovery' in Account > Advanced settings; optionally set bootstrap to a LAN device IP; TURN can be disabled — https://docs.jami.net/en_US/user/faq.html
- Free/libre GNU project, GPLv3, no ads, unlimited — https://jami.net/
- Downloads: Google Play, F-Droid — https://jami.net/download-jami-android ; App Store — https://jami.net/download-jami-ios ; Windows MSI (Win 10/11) — https://jami.net/download-jami-windows ; macOS dmg (14.4+) — https://jami.net/download-jami-macos

**تأیید نشده / نامطمئن:**
- Linux download page not opened (linked as official page).

## LocalSend
**تأییدشده:**
- Share files to nearby devices without internet. Open source, cross-platform, and free — https://localsend.org/download
- Works over local network without internet or third-party servers; HTTPS encryption — https://github.com/localsend/localsend
- Download channels: Play Store, App Store (iOS & macOS), F-Droid, APK, Winget/EXE, Flathub/Snap/DEB/AppImage — https://github.com/localsend/localsend
- Min versions: Android 7.0, iOS 13.0, macOS 11, Windows 10 — https://github.com/localsend/localsend
- Troubleshooting: disable AP isolation, set Windows network Private, VPN may block LAN, manual send by IP; app has no auto-update — https://github.com/localsend/localsend

**تأیید نشده / نامطمئن:**
- Web app at web.localsend.org exists (linked from site footer) but loading it needs internet, so left out of downloads.

## Quick Share (Nearby Share سابق)
**تأییدشده:**
- Quick Share uses Bluetooth to find nearby devices, then transfers over a direct local Wi-Fi connection; no need for same Wi-Fi network or cellular data — https://www.android.com/intl/en_ie/quick-share/with-android/
- Available on Android 6+ devices, Chromebooks, select Windows PCs via Quick Share for Windows; previously Nearby Share — https://support.google.com/android/answer/9286773
- Windows: 64-bit Windows 10+ (Windows 11 for ARM); devices within 16 ft (5 m); transfers E2E encrypted — https://www.android.com/better-together/quick-share-app/
- Sending to iPhone without AirDrop support uses QR code, files uploaded to Google servers, both devices need internet — https://support.google.com/android/answer/9286773
- AirDrop interop only on Pixel 8a+ and certain Samsung, Oppo, OnePlus, Vivo, Xiaomi, Honor, Transsion, Motorola devices — https://support.google.com/android/answer/9286773
- Nearby sharing typically within about 1 foot (30 cm) — https://www.android.com/intl/en_ie/quick-share/with-android/

**تأیید نشده / نامطمئن:**
- Whether a Google account sign-in is required on Android/Windows app was not stated on official pages (visibility 'Your devices' uses same Google Account).
- Direct Windows installer URL on the page is a long dl.google.com tagged link; linked the official landing page instead.

## PairDrop (جانشین Snapdrop)
**تأییدشده:**
- Local file sharing in your web browser; fork of Snapdrop; works on all devices with a modern browser; GPL-3.0 — https://github.com/schlagmichdoch/PairDrop
- Self-hosting on local network (e.g. Raspberry Pi): all peers with private IPs are discoverable; host with Docker or Node.js — https://github.com/schlagmichdoch/PairDrop
- WebRTC needs a signaling server to establish the connection; on same network files never go to a server — https://github.com/schlagmichdoch/PairDrop/blob/master/docs/faq.md
- PWA install from self-hosted instance requires HTTPS — https://github.com/schlagmichdoch/PairDrop/blob/master/docs/faq.md

**تأیید نشده / نامطمئن:**
- Snapdrop (snapdrop.net) current ownership/status not checked on an official page; only PairDrop included.

## F-Droid Nearby (تبادل برنامه بدون اینترنت)
**تأییدشده:**
- Send and receive apps offline: 'No internet? No problem. F-Droid Nearby' — https://f-droid.org/en/tutorials/
- Steps: open F-Droid → Nearby → Find people near me → select each other → choose apps → confirm → Install; all devices need F-Droid installed first — https://f-droid.org/en/tutorials/swap/
- Send apps via Bluetooth or WiFi using the 'Nearby' tab (previously 'Swap'); NFC/Android Beam removed since v1.20; nearby can enable Wi-Fi hotspot — https://f-droid.org/en/docs/FAQ_-_Client/
- Official APK download link — https://f-droid.org/

**تأیید نشده / نامطمئن:**
- Minimum Android version for current F-Droid client not checked.

## Kiwix (ویکی‌پدیای فارسی آفلاین)
**تأییدشده:**
- Kiwix Reader opens ZIM files offline, ad-free, free software; Windows, macOS, Linux, Android, iOS and PWA — https://get.kiwix.org/en/applications/kiwix-reader/
- ZIM flavours: mini (intro only, ~95% smaller), nopic (no images, ~75% smaller), maxi (full) — https://get.kiwix.org/en/applications/kiwix-reader/
- App can share ZIM library across your network without internet; Kiwix-serve hosts ZIM for browsers on LAN — https://get.kiwix.org/en/applications/kiwix-reader/
- Official download links (Play, App Store, Windows zip, macOS dmg, APK, Flathub, AppImage, PWA) — https://get.kiwix.org/applications/download-options/
- Persian Wikipedia ZIMs exist: wikipedia_fa_all maxi 2026-11 (15,267,231,161 bytes), mini 2026-12 (3,747,679,819 B), nopic 2026-12 (7,949,402,594 B); wikipedia_fa_top (50k best articles) maxi/mini/nopic; wikipedia_fa_medicine — https://library.kiwix.org/catalog/v2/entries?lang=fas&category=wikipedia&count=30
- Persian Wiktionary ZIM wiktionary_fa_all_nopic_2026-10 (~87 MB) — https://library.kiwix.org/catalog/v2/entries?lang=fas&count=50
- Only Hotspot packages and custom services are paid; no ads or user data collection — https://get.kiwix.org/en/applications/kiwix-reader/

**تأیید نشده / نامطمئن:**
- ZIM file URLs are dated snapshots (2026-07/10/11/12) and will be replaced by newer dates; link library.kiwix.org for the latest.
- Minimum OS versions not stated on the pages read.

## Organic Maps
**تأییدشده:**
- After downloading maps, search, plan routes, record tracks and navigate without internet; free, no ads, no tracking, no registration — https://organicmaps.app/
- Downloads: App Store, Google Play, Huawei AppGallery, F-Droid; Linux desktop beta on Flathub — https://organicmaps.app/
- Requires at least iOS 15 or Android 5; works without Google Services; needs OpenGL ES 3.0 or Vulkan — https://organicmaps.app/faq/app/which-ios-and-android-versions-are-supported/

**تأیید نشده / نامطمئن:**
- Iran map region naming/size inside the app not checked.

## CoMaps
**تأییدشده:**
- Offline search and routing with just GPS, no mobile data; no data collection; fork of Organic Maps and Maps.Me — https://www.comaps.app/
- Downloads: App Store (iOS & macOS), Google Play, F-Droid, IzzyOnDroid, APK on Codeberg, Flathub — https://www.comaps.app/download

**تأیید نشده / نامطمئن:**
- Minimum OS versions not stated on pages read.

## OsmAnd
**تأییدشده:**
- Free version: limited map downloads — 1 selected region (a country); first downloaded map sets the free region; world overview and plugin maps not counted — https://osmand.net/docs/user/purchases/android
- Free: ad-free, offline navigation, offline search, trip recording, monthly updates of maps already on device — https://osmand.net/docs/user/purchases/android
- Same 1-region limit on iOS — https://osmand.net/docs/user/purchases/ios
- Paid: Maps+ (€69.99 lifetime / €14.99 yr) unlocks unlimited downloads, topography, Wikivoyage; Pro subscription — https://osmand.net/docs/user/purchases/android
- Works totally offline; no account required — https://osmand.net/

**تأیید نشده / نامطمئن:**
- Minimum OS not checked. Prices shown were during a Christmas sale ending Jan 1 23:59 UTC.

