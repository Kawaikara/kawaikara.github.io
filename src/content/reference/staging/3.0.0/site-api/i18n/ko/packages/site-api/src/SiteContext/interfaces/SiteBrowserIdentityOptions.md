---
title: "SiteBrowserIdentityOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "User-Agent, Client Hints와 HTTPS 헤더 적용 범위를 지정합니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteBrowserIdentityOptions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:134](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L134)

User-Agent, Client Hints와 HTTPS 헤더 적용 범위를 지정합니다.

## Properties

### clientHints?

> `readonly` `optional` **clientHints?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:142](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L142)

생략하거나 auto면 Chrome UA의 브랜드 목록을 사용합니다. 직접 Sec-CH-UA 문자열을 지정할 수도 있습니다.

### requestHeaderOverrides?

> `readonly` `optional` **requestHeaderOverrides?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:138](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L138)

일치하는 HTTPS 요청에 덮어쓸 HTTP 헤더입니다. 이름은 대소문자를 구분하지 않습니다.

***

### requestHosts?

> `readonly` `optional` **requestHosts?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:140](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L140)

식별 헤더를 적용할 HTTPS 호스트입니다. 생략하면 모든 HTTPS 요청에 적용합니다.

***

### userAgent?

> `readonly` `optional` **userAgent?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:136](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L136)

모든 OS에 적용할 완전한 User-Agent 또는 런타임 UA에서 앱 토큰을 제거하는 chromium 지정값입니다.
