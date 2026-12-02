---
title: "SiteRequestRedirect"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "요청 hook이 반환하는 취소 또는 redirect 지시입니다. 반환하지 않으면 원래 요청을 유지합니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteRequestRedirect.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:364](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L364)

요청 hook이 반환하는 취소 또는 redirect 지시입니다. 반환하지 않으면 원래 요청을 유지합니다.

## Properties

### cancel?

> `readonly` `optional` **cancel?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:366](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L366)

true면 원래 네트워크 요청을 취소합니다.

### redirectURL?

> `readonly` `optional` **redirectURL?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:368](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L368)

원래 요청 대신 이동할 URL입니다.
