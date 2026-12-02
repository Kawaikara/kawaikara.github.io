---
title: "SiteCookieMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "값을 노출하지 않고 쿠키 존재 여부를 확인하기 위한 이름·도메인 쌍입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieMetadata.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:92](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L92)

값을 노출하지 않고 쿠키 존재 여부를 확인하기 위한 이름·도메인 쌍입니다.

## Properties

### domain

> `readonly` **domain**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:96](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L96)

쿠키가 속하는 도메인입니다. 값 없이도 존재 여부를 확인할 때 사용합니다.

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:94](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L94)

사용자에게 표시하거나 해당 리소스를 식별할 이름입니다. id와 역할을 구분하세요.
