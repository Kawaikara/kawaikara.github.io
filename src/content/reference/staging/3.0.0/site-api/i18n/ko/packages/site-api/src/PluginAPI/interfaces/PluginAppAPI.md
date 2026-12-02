---
title: "PluginAppAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "제한된 앱 서비스입니다. Electron BrowserWindow나 앱 내부 객체를 임의로 연결하는 대상이 아닙니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginAppAPI.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:87](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L87)

제한된 앱 서비스입니다. Electron BrowserWindow나 앱 내부 객체를 임의로 연결하는 대상이 아닙니다.

## Properties

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLocaleContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLocaleContext/"><code>SiteLocaleContext</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:93](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L93)

Main이 언어를 결정하고 실제 번역 리소스는 Bundle이 소유합니다.

### logger

> `readonly` **logger**: [`SiteLogger`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLogger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLogger/"><code>SiteLogger</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:91](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L91)

앱이 Plugin id로 범위를 표시하는 logger입니다.

***

### videoEffects?

> `readonly` `optional` **videoEffects?**: [`VideoEffectsAPI`](/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectsAPI/"><code>VideoEffectsAPI</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:89](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L89)

권한과 현재 생명주기로 제한된 영상 처리 서비스입니다.
