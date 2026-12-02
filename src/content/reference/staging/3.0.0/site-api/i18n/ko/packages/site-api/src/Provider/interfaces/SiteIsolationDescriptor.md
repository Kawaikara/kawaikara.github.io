---
title: "SiteIsolationDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "사이트 Session의 격리·프로필 공유와 DRM 여부를 지정합니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteIsolationDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:200](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L200)

사이트 Session의 격리·프로필 공유와 DRM 여부를 지정합니다.

## Properties

### defaultBrowserProfile?

> `readonly` `optional` **defaultBrowserProfile?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:205](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L205)

기본으로 사용할 Plugin 내부 브라우저 프로필 id입니다. 생략하면 사이트 전용 지속형 Session으로 분리합니다.

### drm?

> `readonly` `optional` **drm?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:207](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L207)

DRM 연동임을 표시하여 Session을 공유하기 전에 앱이 안내할 수 있게 합니다.
