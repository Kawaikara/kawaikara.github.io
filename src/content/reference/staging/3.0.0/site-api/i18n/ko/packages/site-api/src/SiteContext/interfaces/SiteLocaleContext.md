---
title: "SiteLocaleContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "앱·Bundle·사이트에 대해 호스트가 결정한 언어 정보입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteLocaleContext.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:271](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L271)

앱·Bundle·사이트에 대해 호스트가 결정한 언어 정보입니다.

## Properties

### app

> `readonly` **app**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:273](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L273)

확정된 앱 locale입니다. system이면 Electron이 OS 언어를 사용해야 합니다.

### plugin

> `readonly` **plugin**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:275](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L275)

현재 Provider를 소유하는 Bundle의 확정된 locale입니다.

***

### site

> `readonly` **site**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:277](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L277)

현재 사이트의 확정된 locale입니다.
