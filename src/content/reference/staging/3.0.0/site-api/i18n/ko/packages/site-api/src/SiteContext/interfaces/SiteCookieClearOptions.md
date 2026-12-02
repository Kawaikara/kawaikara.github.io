---
title: "SiteCookieClearOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "삭제 대상 쿠키의 호스트 범위와 선택적 이름 목록입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieClearOptions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:106](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L106)

삭제 대상 쿠키의 호스트 범위와 선택적 이름 목록입니다.

## Extends

- [`SiteCookieQuery`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieQuery/)

## Properties

### domains

> `readonly` **domains**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:102](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L102)

HTTPS 호스트 목록입니다. 상위 호스트는 하위 도메인도 포함합니다.

#### Inherited from

[`SiteCookieQuery`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieQuery/).[`domains`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieQuery/#domains)

### names?

> `readonly` `optional` **names?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:108](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L108)

생략하면 지정한 도메인 범위의 모든 쿠키를 제거합니다.
