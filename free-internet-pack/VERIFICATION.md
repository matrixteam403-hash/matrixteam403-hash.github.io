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

## Proton VPN (Free)
**تأییدشده:**
- Free plan: 1 device, no ads, no logs, 'Unlimited and free forever', Stealth protocol included — https://protonvpn.com/free-vpn
- Free plan: 'No credit card required', 1 device, medium VPN speed, servers in 10 countries (randomly selected); no time/speed/data limits — https://protonvpn.com/free-vpn/free-vs-paid
- Signup needs a non-Proton recovery email; free countries: NL, JP, RO, PL, NO, CH, SG, MX, CA, US — https://protonvpn.com/support/how-to-create-free-vpn-account
- Google Play / App Store links taken from official page — https://protonvpn.com/free-vpn

**تأیید نشده / نامطمئن:**
- Minimum OS versions not fetched.
- Whether Proton signup/site is reachable from inside Iran not checked.

## Tor Browser
**تأییدشده:**
- Download page: Desktop (Windows/macOS/Linux) + Android; stable 16.0.4 — https://download.torproject.org/tor-browser-for-desktop/
- Android on Google Play + APKs; no iOS version, Onion Browser suggested — https://download.torproject.org/tor-browser-for-android/
- Iran guidance: GetTor bot/email, Connection Assist pick 'Iran', WebTunnel then obfs4 then Snowflake then dnstt/Orbot; bridges.torproject.org blocked in Iran — https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/
- Entering bridges on desktop/Android — https://support.torproject.org/tor-browser/circumvention/using-bridges/

**تأیید نشده / نامطمئن:**
- Minimum OS versions not stated on the download pages.

## Orbot
**تأییدشده:**
- Free and open source; Android + iOS; offers Tor bridges for restricted networks; per-app routing on Android — https://orbot.app/en/
- Google Play, F-Droid (https://guardianproject.info/fdroid), App Store, direct APK https://guardianproject.info/releases/orbot-latest.apk, GitHub releases https://github.com/guardianproject/orbot/releases and https://github.com/guardianproject/orbot-ios/releases — https://orbot.app/en/download

**تأیید نشده / نامطمئن:**
- needs_account / needs_card: no sign-up or payment is mentioned anywhere; 'no' inferred
- Speed limitation is general Tor behaviour (3-hop routing stated on torproject.org desktop page), not an Orbot-specific official statement

## Hiddify
**تأییدشده:**
- 'free, open-source and ad-free proxy and VPN client for Android, iOS, Windows, macOS and Linux', built on sing-box — https://github.com/hiddify/hiddify-app
- Built-in free WARP and Psiphon profiles; ready rules for Iran — https://github.com/hiddify/hiddify-app
- Store links: Google Play app.hiddify.com, App Store id6596777532, Microsoft Store 9ndgwm32bnxk; direct release files — https://github.com/hiddify/hiddify-app and https://hiddify.com/app/How-to-install-Hiddify-app/
- Requirements: Android 7.0+, iOS 15.5+, Windows 10 1809+/11 64-bit, macOS 13+, 64-bit Linux; no Windows 7/8 — https://hiddify.com/app/How-to-install-Hiddify-app/
- App Store not available in every country — https://hiddify.com/app/How-to-install-Hiddify-app/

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

## MahsaNG
**تأییدشده:**
- README: v2rayNG client 'aimed to provide free vpn for everyone'; donated configs redistributed; parts of source closed — https://github.com/GFW-knocker/MahsaNG
- Latest release v19 (2026-11-29) with arm64/armv7/universal/x86 APKs — https://github.com/GFW-knocker/MahsaNG/releases/tag/v19-(1405-9-7)
- Google Play listing by Holistic Resilience, 5M+ downloads, updated 2026-11-30, uses third-party configs donated via Mahsa Server — https://play.google.com/store/apps/details?id=com.MahsaNet.MahsaNG
- minSdkVersion 21 — https://github.com/GFW-knocker/MahsaNG/blob/master/V2rayNG/app/build.gradle

**تأیید نشده / نامطمئن:**
- Exact button names in setup steps not taken from an official guide.
- Whether ads are shown in the app not confirmed (README mentions an ads service for providers).

## Mahsa VPN
**تأییدشده:**
- mahsanet.com product list
- App Store price 0, requires iOS 17.6

## CompassVPN
**تأییدشده:**
- mahsanet.com product list, open source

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

## Kolibri
**تأییدشده:**
- Version 0.19.5 released July 14, 2026; supported languages include Farsi; Windows (Vista–11), Debian/Ubuntu, Raspberry Pi, macOS, Python — https://learningequality.org/download/
- Android app: Android 8.0+, app ~200MB, download from Google Play; Learn-only devices can get resources from other Kolibris on the local network — https://kolibri.readthedocs.io/en/latest/install/android.html
- MIT license; Android app data stays on device unless you sync — https://learningequality.org/download/
- Release v0.19.5 includes universal APK, exe, dmg, deb — https://github.com/learningequality/kolibri/releases/latest
- Public Studio channel list has no Persian-language channel; a few multilingual channels list 'fa' among included languages (e.g. Global Digital Library, Blockly Games, African Storybook) — https://studio.learningequality.org/api/public/v1/channels

**تأیید نشده / نامطمئن:**
- Amount/quality of Persian material inside the multilingual channels.

## First Aid – IFRC (کمک‌های اولیه صلیب سرخ/هلال احمر)
**تأییدشده:**
- Official IFRC app; 'Preloaded content means you have access to all information at any time, even without a cellular or WiFi connection'; Free; updated Sep 8, 2026 — https://play.google.com/store/apps/details?id=com.cube.gdpc.fa
- App Store: version 4.2.5 (2026-10-20), languages include Persian, requires iOS 26.0 or later, free — https://apps.apple.com/us/app/first-aid-ifrc/id1312876691
- Developer website is the IFRC Global First Aid Reference Centre — https://play.google.com/store/apps/details?id=com.cube.gdpc.fa

**تأیید نشده / نامطمئن:**
- Whether an account is ever required (none mentioned in official listings; set false).
- Iran-specific localized content by the Iranian Red Crescent reported by third parties, not confirmed on an official IFRC/IRCS page.
- Whether content for a chosen country/language downloads on first selection or is fully bundled.

## Kiwix – محتوای فارسی بیشتر (غیر از ویکی‌پدیا)
**تأییدشده:**
- library.kiwix.org catalog: 309 entries with language 'fas' (280 TED) — https://library.kiwix.org/catalog/v2/entries?lang=fas&count=400
- Persian ZIM names/sizes/dates as listed in zim_list (medicine 2026-10, wikibooks/wikisource/wikiquote/wiktionary 2026-10, wikivoyage 2026-12, phet 2026-11, gutenberg 2026-11, top 2026-07) — https://library.kiwix.org/catalog/v2/entries?lang=fas&count=400
- Kiwix Android release 4.1.0 on 2026-12-25 — https://github.com/kiwix/kiwix-android/releases/latest
- Direct download.kiwix.org URLs checked with HTTP HEAD (200) on 2027-01-01 — https://download.kiwix.org/zim/

**تأیید نشده / نامطمئن:**
- Sizes rounded from catalog 'length' (bytes/1e6).

## Mahsa Alert (مهساالرت)
**تأییدشده:**
- mahsaalert.app/en/download: free, no account, iOS/Android/PWA/Telegram
- mahsaalert.app/en/faq: offline cache, internet needed for new alerts
- App Store requires iOS 15.0

## Radar (وضعیت اینترنت ایران)
**تأییدشده:**
- mahsanet.com product list

## Google Translate (offline language packs)
**تأییدشده:**
- Languages can be downloaded and translated without internet; if no Download button appears the language can't be downloaded — https://support.google.com/translate/answer/6142473?hl=en
- Play listing: Offline translation in 59 languages; Persian is among 108 supported (online) languages — https://play.google.com/store/apps/details?id=com.google.android.apps.translate&hl=en
- Official about page: 'No internet? No problem. Download a language' + store links — https://translate.google.com/intl/en/about/languages/

**تأیید نشده / نامطمئن:**
- Whether Persian is one of the 59 offline languages (Google's pages fetched don't list the 59); must check the Download button in-app
- Exact language-pack sizes

## Microsoft Translator (offline language packs)
**تأییدشده:**
- Android: menu ⋮ → Offline Languages → download; text translation works offline — https://www.microsoft.com/en-us/translator/help/android
- Persian: Text=Yes, Speech=no, TTS=Yes (no offline column on current table) — https://www.microsoft.com/en-us/translator/languages/
- Play listing: translate text/speech/images in 100+ languages for free; updated Jun 29, 2026 — https://play.google.com/store/apps/details?id=com.microsoft.translator&hl=en
- Official store links (Play, iTunes id1018949559) — https://www.microsoft.com/en-us/translator/apps/

**تأیید نشده / نامطمئن:**
- Persian offline pack currently available (only an April 2016 Microsoft blog lists Persian as offline: https://www.microsoft.com/en-us/translator/blog/2016/04/07/microsoft-translator-now-offers-the-most-comprehensive-translation-solution-for-the-ios-ecosystem/)
- Offline on iOS for Persian
- Pack sizes

## PocketPal AI
**تأییدشده:**
- Runs entirely on phone; no account, no cloud, no internet required after downloading a model; free & open source (MIT); optional PocketPal Plus — https://raw.githubusercontent.com/a-ghorbani/pocketpal-ai/main/README.md
- Latest release v1.25.1 published 2026-12-02, APK 304,898,776 bytes — https://api.github.com/repos/a-ghorbani/pocketpal-ai/releases/latest
- App Store / Google Play links — https://raw.githubusercontent.com/a-ghorbani/pocketpal-ai/main/README.md

**تأیید نشده / نامطمئن:**
- Quality of Persian answers (model-dependent)
- Minimum Android/iOS version

## Google AI Edge Gallery
**تأییدشده:**
- Fully offline on-device inference; Android 12+ / iOS 17+; Play, App Store, macOS DMG; APK for users without Google Play — https://raw.githubusercontent.com/google-ai-edge/gallery/main/README.md
- Latest release 1.0.25 published 2026-12-17; ai_edge_gallery_app.apk 101,804,156 bytes — https://api.github.com/repos/google-ai-edge/gallery/releases/latest
- License Apache 2.0; experimental Beta — https://raw.githubusercontent.com/google-ai-edge/gallery/main/README.md

**تأیید نشده / نامطمئن:**
- Persian answer quality
- Whether Hugging Face model downloads need a login for every model (README only says HF integration)

## Ollama
**تأییدشده:**
- Windows 10 22H2 or newer; ≥4GB for binaries; models tens to hundreds of GB — https://docs.ollama.com/windows
- macOS Sonoma (v14) or newer — https://docs.ollama.com/macos
- Latest release v0.40.26 published 2026-12-24; OllamaSetup.exe 2,109,369,192 bytes; Ollama.dmg 243,099,469 bytes — https://api.github.com/repos/ollama/ollama/releases/latest
- Local vs cloud models; cloud models need usage credits or paid plan; Linux install via curl install.sh — https://ollama.com/download
- gemma3:1b = 806MB — https://ollama.com/library/gemma3/tags

## LM Studio
**تأییدشده:**
- Supports macOS (Apple Silicon, 14.0+), Windows x64/ARM (AVX2), Linux x64/ARM64 AppImage Ubuntu 20.04+; 16GB RAM recommended; can operate entirely offline after getting model files — https://lmstudio.ai/docs/app/system-requirements
- Windows version 0.4.32; 'Available under the terms of use' — https://lmstudio.ai/download

**تأیید نشده / نامطمئن:**
- Direct macOS/Linux file URLs (download page served Windows link only); use https://lmstudio.ai/download
- Explicit 'free' wording
- Whether Bionic (new agent app) needs an account for local use

## Jan
**تأییدشده:**
- Jan v0.8.8 published 2026-10-28; assets Jan_0.8.8_x64-setup.exe 571,697,752 B, universal.dmg 115,908,917 B, amd64.AppImage 712,755,704 B; local models don't run on Intel Macs; fix for non-English Windows usernames — https://api.github.com/repos/janhq/jan/releases/latest
- 'Free & Open source'; run open models locally or connect to cloud models — https://www.jan.ai/

**تأیید نشده / نامطمئن:**
- Minimum OS versions

## OCR – Character Recognizer (Tesseract)
**تأییدشده:**
- Offline on-device OCR, 120+ languages, Tesseract 5 — https://raw.githubusercontent.com/SubhamTyagi/android-ocr/master/README.md
- Release v6.1 published 2026-08-06; universal APK 34,953,844 B; SDK 21/22 support ended — https://api.github.com/repos/SubhamTyagi/android-ocr/releases/latest
- Tesseract language code fas = Persian — https://tesseract-ocr.github.io/tessdoc/Data-Files-in-different-versions.html
- fas.traineddata (best) = 3,325,955 bytes — https://api.github.com/repos/tesseract-ocr/tessdata_best/contents/fas.traineddata

**تأیید نشده / نامطمئن:**
- Exact min Android version (inferred 6.0 from SDK 21/22 drop)
- Persian accuracy in this app

## Aard 2 (offline Wikipedia/dictionary reader)
**تأییدشده:**
- Release 0.62 published 2026-12-17; APK 8,878,239 bytes; fixed startup crash on Android 7 — https://api.github.com/repos/itkach/aard2-android/releases/latest
- Dictionary list pages (official wiki); RWTH Aachen FTP as a source — https://github.com/itkach/slob/wiki/Dictionaries
- Persian Wikipedia slob listed (fawiki) — https://github.com/itkach/slob/wiki/Wikipedia
- fawiki-20261201.slob = 1.8G, dated 2026-12-21 — http://ftp.halifax.rwth-aachen.de/aarddict/fawiki/fawiki20261201-slob/
- No Persian entry in official Wiktionary list — https://github.com/itkach/slob/wiki/Wiktionary-and-Wikibooks

**تأیید نشده / نامطمئن:**
- Min Android version

## VLC media player
**تأییدشده:**
- Free and open source, plays most multimedia files, no spyware/ads/tracking; v3.0.24 — https://www.videolan.org/vlc/
- Official downloads incl. Android (Play), iOS, Windows, macOS, Linux — https://www.videolan.org/vlc/
- iOS App Store link id650377962 from official page — https://www.videolan.org/vlc/download-ios.html
- Persian translation file exists in official VLC source — https://github.com/videolan/vlc/blob/master/po/fa.po
- Android app has values-fa (Persian) resources — https://github.com/videolan/vlc-android
- On F-Droid as org.videolan.vlc — https://f-droid.org/packages/org.videolan.vlc/

**تأیید نشده / نامطمئن:**
- Download URL pinned to 3.0.24; newer versions will replace it — use the main page link if it breaks.

## KeePassDX
**تأییدشده:**
- Local password manager for Android, KeePass .kdbx format, open source GPL3, no ads, main features free — https://github.com/Kunzisoft/KeePassDX
- Download sources: Google Play (free), F-Droid (libre, recommended), GitHub releases — https://github.com/Kunzisoft/KeePassDX
- Latest release 4.6.3 on 2026-12-24 — https://github.com/Kunzisoft/KeePassDX/releases/latest
- Persian resources (values-fa) in app — https://github.com/Kunzisoft/KeePassDX/tree/master/app/src/main/res

**تأیید نشده / نامطمئن:**
- Translation completeness of Persian UI not checked.

## KeePassXC
**تأییدشده:**
- 'No clouds. No 3rd parties.' Version 2.8.0; Windows 10/11 (requires MSVC Redistributable), macOS 12+, Linux AppImage/Flatpak — https://keepassxc.org/download/
- Legacy installer for Windows 7/8 no longer supported after 2.7.12 — https://keepassxc.org/download/
- Release 2.8.0 published 2026-10-21 — https://github.com/keepassxreboot/keepassxc/releases/latest
- No Persian (fa) file in official translations folder — https://github.com/keepassxreboot/keepassxc/tree/develop/share/translations

## Aegis Authenticator
**تأییدشده:**
- Free, secure, open source 2FA app for Android; Play Store and F-Droid — https://getaegis.app/
- Encrypted vault (AES-256-GCM), HOTP/TOTP, import from Google Authenticator/Authy/2FAS etc., encrypted export & automatic backups — https://github.com/beemdevelopment/Aegis
- Latest release v3.4.3 on 2026-09-06 — https://github.com/beemdevelopment/Aegis/releases/latest
- Persian resources values-fa-rIR — https://github.com/beemdevelopment/Aegis/tree/master/app/src/main/res
- minSdkVersion 23 — https://github.com/beemdevelopment/Aegis/blob/master/app/build.gradle

**تأیید نشده / نامطمئن:**
- 'Works completely offline' appears on the official site only as a quoted user review; offline operation follows from TOTP design and local vault.

## 2FAS Auth
**تأییدشده:**
- 'It's 100% free and works offline'; '100% anonymous and doesn't require an account'; supports 19 languages; sync via export files, iCloud or Google Drive — https://2fas.com/auth/
- Play (com.twofasapp) and App Store (id1217793794) links from official page — https://2fas.com/auth/
- Android release 6.1.0 on 2026-10-19; iOS release on 2026-12-13 — https://github.com/twofas/2fas-android/releases/latest , https://github.com/twofas/2fas-ios/releases/latest

**تأیید نشده / نامطمئن:**
- Whether Persian is among the 19 languages.
- Min OS versions not stated on official page.

## Ente Auth
**تأییدشده:**
- 'Offline mode — Use without an account' / 'Use without backups'; available on App Store, Play, F-Droid, Web, macOS, Linux, Windows; AGPL-3.0 — https://ente.io/auth/
- Auth release auth-v4.4.27 on 2026-11-19 with exe/AppImage/deb/rpm/apk/dmg — https://github.com/ente/ente/releases
- ente.com/download/auth/exe redirects to GitHub asset ente-auth-v4.4.27-installer.exe (GET checked 2027-01-01) — https://ente.com/download/auth/exe

**تأیید نشده / نامطمئن:**
- Persian UI not checked.
- Min OS not stated.

## Syncthing (+ Syncthing-Fork برای اندروید)
**تأییدشده:**
- Official downloads: v2.2.0 base binaries; Windows Setup, SyncTrayzor, syncthing-macos integrations — https://syncthing.net/downloads/
- Official syncthing-android is discontinued ('last release ... December 2024 ... repo will be archived'); repo archived — https://github.com/syncthing/syncthing-android
- Syncthing community contributions page lists Android: Syncthing-Fork (github.com/researchxxl/syncthing-android) and BasicSync — https://docs.syncthing.net/users/contrib.html
- Syncthing-Fork release v2.2.0.2 on 2026-12-15; on F-Droid as com.github.catfriend1.syncthingfork — https://github.com/researchxxl/syncthing-android
- Local discovery uses LAN broadcast; router must allow broad-/multicasts; sync port 22000 — https://docs.syncthing.net/users/firewall.html , https://docs.syncthing.net/specs/localdisco-v4.html
- Syncthing-Fork has no values-fa resources — https://github.com/researchxxl/syncthing-android/tree/main/app/src/main/res

**تأیید نشده / نامطمئن:**
- Syncthing docs list Syncthing-Fork as a community contribution, not an 'official' app; no wording of an official endorsement beyond that listing.
- iOS: docs list Synctrain (App Store) as community app; not included here.

## Fossify File Manager
**تأییدشده:**
- Fossify: no ads, no tracking, open source; File Manager 'Browse folders, manage archives, organize storage'; Google Play and F-Droid — https://www.fossify.org/
- 'No internet access required – your files stay private'; compression, root/SD/USB — https://github.com/FossifyOrg/File-Manager
- Release 1.6.5 on 2026-11-21 — https://github.com/FossifyOrg/File-Manager/releases/latest
- Persian resources values-fa — https://github.com/FossifyOrg/File-Manager/tree/main/app/src/main/res

## Fossify Notes
**تأییدشده:**
- 'operates offline without internet permission', ad-free, auto-save, widget — https://github.com/FossifyOrg/Notes
- Release 1.7.0 on 2026-01-30 (within 18 months) — https://github.com/FossifyOrg/Notes/releases
- Play org.fossify.notes and F-Droid links from official site — https://www.fossify.org/apps/notes/
- Persian resources values-fa — https://github.com/FossifyOrg/Notes/tree/main/app/src/main/res

## Binary Eye
**تأییدشده:**
- Free, no ads, open source barcode scanner; can also generate barcodes; uses ZXing-C++ — https://github.com/markusfisch/BinaryEye
- Release 2.0.0 on 2026-12-30 — https://github.com/markusfisch/BinaryEye/releases/latest
- minSdk 21 — https://github.com/markusfisch/BinaryEye/blob/master/app/build.gradle
- Persian resources values-fa — https://github.com/markusfisch/BinaryEye/tree/master/app/src/main/res

**تأیید نشده / نامطمئن:**
- Play/F-Droid package pages exist (HTTP 200) for de.markusfisch.android.binaryeye; listing text not read.

## Obsidian
**تأییدشده:**
- 'Free without limits. No sign-up required.'; Sync $4/mo and Publish $8/mo optional; commercial license not required — https://obsidian.md/pricing
- 'data is stored locally on your device'; no telemetry — https://obsidian.md/pricing
- Downloads v1.16.2 for iOS, Android (Play + APK), Windows, Mac, Linux — https://obsidian.md/download
- Persian translation file fa.txt in official translations repo — https://github.com/obsidianmd/obsidian-translations/tree/master/translations

**تأیید نشده / نامطمئن:**
- Versioned download URLs will change; use https://obsidian.md/download if they break.

## KOReader
**تأییدشده:**
- Document viewer; EPUB, PDF, DjVu, CBZ, FB2, TXT, HTML, RTF, CHM, DOC, MOBI; Kindle, Kobo, PocketBook, Android, desktop Linux — https://koreader.rocks/
- Release v2026.07.1 on 2026-08-01 with Android APKs (arm/arm64/x86), Linux AppImage/deb, e-reader zips — https://github.com/koreader/koreader/releases/latest
- F-Droid package org.koreader.launcher.fdroid — https://f-droid.org/packages/org.koreader.launcher.fdroid/
- Persian 'fa' folder in official translations repo — https://github.com/koreader/koreader-translations

**تأیید نشده / نامطمئن:**
- RTL/Persian book rendering quality.

## Material Files
**تأییدشده:**
- Open source Material Design file manager for Android 5.0+; archive support; FTP/SFTP/SMB/WebDAV — https://github.com/zhanghai/MaterialFiles
- Play, F-Droid and GitHub APK links — https://github.com/zhanghai/MaterialFiles
- Release v1.7.5 on 2026-09-20 — https://github.com/zhanghai/MaterialFiles/releases/latest
- Persian resources values-fa — https://github.com/zhanghai/MaterialFiles/tree/master/app/src/main/res

