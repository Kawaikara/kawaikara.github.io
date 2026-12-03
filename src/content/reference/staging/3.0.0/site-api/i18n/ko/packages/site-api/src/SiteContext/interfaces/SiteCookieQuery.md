---
title: "SiteCookieQuery"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "조회 대상 HTTPS 호스트 범위입니다. 상위 호스트는 하위 도메인도 포함합니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieQuery.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L100)

조회 대상 HTTPS 호스트 범위입니다. 상위 호스트는 하위 도메인도 포함합니다.

## Extended by

- [`SiteCookieClearOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieClearOptions/)

## Properties

### domains

> `readonly` **domains**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:102](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L102)

HTTPS 호스트 목록입니다. 상위 호스트는 하위 도메인도 포함합니다.
