---
title: "Providers"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · categories"
description: "Modules and symbols in the Providers area of Built-in Sites. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/providers"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "categories/providers.md"
symbolKind: "Reference"
---
## Classes

- [AbstractUrlProvider](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/) — Standard URL-backed Provider lifecycle with application-owned page hooks.
- [AppleMusicProvider](/api/staging/3.0.0/builtin-sites/Providers/AppleMusic/Provider/classes/AppleMusicProvider/) — Implements the apple music site provider.
- [AppleTvProvider](/api/staging/3.0.0/builtin-sites/Providers/AppleTv/Provider/classes/AppleTvProvider/) — Implements the apple tv site provider.
- [ChzzkProvider](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Provider/classes/ChzzkProvider/) — Site identity and player policy; optional behavior belongs to attached Plugins.
- [CoupangPlayProvider](/api/staging/3.0.0/builtin-sites/Providers/CoupangPlay/Provider/classes/CoupangPlayProvider/) — Implements the coupang play site provider.
- [CrunchyrollProvider](/api/staging/3.0.0/builtin-sites/Providers/Crunchyroll/Provider/classes/CrunchyrollProvider/) — Implements the crunchyroll site provider.
- [default](/api/staging/3.0.0/builtin-sites/Providers/AppleTv/Plugins/Storefront/Plugin/classes/default/) — Optional page enhancement, independently managed by App.
- [default](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/AdBlock/Plugin/classes/default/) — Optional request blocking, page patches and clip advertisement fallback.
- [default](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Clips/Plugin/classes/default/) — Optional clip navigation and auto-advance.
- [default](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Quality/Plugin/classes/default/) — Optional quality rewriting and player quality menu integration.
- [default](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Upscaling/Plugin/classes/default/) — Optional live/VOD processing. Selection never mutates original playback or App site policy.
- [default](/api/staging/3.0.0/builtin-sites/Providers/Wavve/Plugins/ResponsiveViewport/Plugin/classes/default/) — Optional page enhancement, independently managed by App.
- [default](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Plugins/Shorts/Plugin/classes/default/) — Optional Shorts navigation, auto-advance and publisher filtering.
- [DisneyPlusProvider](/api/staging/3.0.0/builtin-sites/Providers/DisneyPlus/Provider/classes/DisneyPlusProvider/) — Implements the disney plus site provider.
- [LaftelProvider](/api/staging/3.0.0/builtin-sites/Providers/Laftel/Provider/classes/LaftelProvider/) — Implements the laftel site provider.
- [NetflixProvider](/api/staging/3.0.0/builtin-sites/Providers/Netflix/Provider/classes/NetflixProvider/) — Implements the Netflix site provider.
- [PrimeVideoProvider](/api/staging/3.0.0/builtin-sites/Providers/PrimeVideo/Provider/classes/PrimeVideoProvider/) — Implements the prime video site provider.
- [RidiBooksProvider](/api/staging/3.0.0/builtin-sites/Providers/RidiBooks/Provider/classes/RidiBooksProvider/) — Implements the ridi books site provider.
- [SpotifyProvider](/api/staging/3.0.0/builtin-sites/Providers/Spotify/Provider/classes/SpotifyProvider/) — Implements the spotify site provider.
- [TvingProvider](/api/staging/3.0.0/builtin-sites/Providers/Tving/Provider/classes/TvingProvider/) — Implements the tving site provider.
- [TwitchProvider](/api/staging/3.0.0/builtin-sites/Providers/Twitch/Provider/classes/TwitchProvider/) — Implements the twitch site provider.
- [VideoProvider](/api/staging/3.0.0/builtin-sites/Providers/Video/Provider/classes/VideoProvider/) — Implements the video site provider.
- [WatchaProvider](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/classes/WatchaProvider/) — Implements the WATCHA site provider.
- [WavveProvider](/api/staging/3.0.0/builtin-sites/Providers/Wavve/Provider/classes/WavveProvider/) — Implements the wavve site provider.
- [YouTubeMusicProvider](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/classes/YouTubeMusicProvider/) — Implements the you tube music site provider.
- [YouTubeProvider](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Provider/classes/YouTubeProvider/) — Site navigation, authentication and PiP policy; Shorts is an attached Plugin.

## Interfaces

- [SiteExternalLoginFlow](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow/) — Describes the site external login flow contract.

## Functions

- [repairIncompleteGoogleSession()](/api/staging/3.0.0/builtin-sites/Providers/Google/SessionRepair/functions/repairIncompleteGoogleSession/) — Retired external-login builds could import only the regional Google cookie family. accounts.google.com then sees an account while YouTube and google.com do not, making BootstrapSession redirect indefinitely. Repair only that exact incomplete shape; a complete single- or multi-account Session is never cleared.

## Variables

- [CHZZK_AD_BLOCKING](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Contracts/variables/CHZZK_AD_BLOCKING/) — Optional coordination between Clips and ad blocking, without class references.

## Modules

- [Contracts](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Contracts/)
- [Plugin · Plugins / AdBlock](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/AdBlock/Plugin/)
- [Plugin · Plugins / Clips](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Clips/Plugin/)
- [Plugin · Plugins / Quality](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Quality/Plugin/)
- [Plugin · Plugins / ResponsiveViewport](/api/staging/3.0.0/builtin-sites/Providers/Wavve/Plugins/ResponsiveViewport/Plugin/)
- [Plugin · Plugins / Shorts](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Plugins/Shorts/Plugin/)
- [Plugin · Plugins / Storefront](/api/staging/3.0.0/builtin-sites/Providers/AppleTv/Plugins/Storefront/Plugin/)
- [Plugin · Plugins / Upscaling](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Upscaling/Plugin/)
- [Provider · Providers / AppleMusic](/api/staging/3.0.0/builtin-sites/Providers/AppleMusic/Provider/)
- [Provider · Providers / AppleTv](/api/staging/3.0.0/builtin-sites/Providers/AppleTv/Provider/)
- [Provider · Providers / Chzzk](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Provider/)
- [Provider · Providers / CoupangPlay](/api/staging/3.0.0/builtin-sites/Providers/CoupangPlay/Provider/)
- [Provider · Providers / Crunchyroll](/api/staging/3.0.0/builtin-sites/Providers/Crunchyroll/Provider/)
- [Provider · Providers / DisneyPlus](/api/staging/3.0.0/builtin-sites/Providers/DisneyPlus/Provider/)
- [Provider · Providers / Laftel](/api/staging/3.0.0/builtin-sites/Providers/Laftel/Provider/)
- [Provider · Providers / Netflix](/api/staging/3.0.0/builtin-sites/Providers/Netflix/Provider/)
- [Provider · Providers / PrimeVideo](/api/staging/3.0.0/builtin-sites/Providers/PrimeVideo/Provider/)
- [Provider · Providers / RidiBooks](/api/staging/3.0.0/builtin-sites/Providers/RidiBooks/Provider/)
- [Provider · Providers / Spotify](/api/staging/3.0.0/builtin-sites/Providers/Spotify/Provider/)
- [Provider · Providers / Tving](/api/staging/3.0.0/builtin-sites/Providers/Tving/Provider/)
- [Provider · Providers / Twitch](/api/staging/3.0.0/builtin-sites/Providers/Twitch/Provider/)
- [Provider · Providers / Video](/api/staging/3.0.0/builtin-sites/Providers/Video/Provider/)
- [Provider · Providers / Watcha](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/)
- [Provider · Providers / Wavve](/api/staging/3.0.0/builtin-sites/Providers/Wavve/Provider/)
- [Provider · Providers / YouTube](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Provider/)
- [Provider · Providers / YouTubeMusic](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/)
- [Providers entry point](/api/staging/3.0.0/builtin-sites/Providers/Index/) — Re-exports AppleMusicProvider
- [SessionRepair](/api/staging/3.0.0/builtin-sites/Providers/Google/SessionRepair/)
