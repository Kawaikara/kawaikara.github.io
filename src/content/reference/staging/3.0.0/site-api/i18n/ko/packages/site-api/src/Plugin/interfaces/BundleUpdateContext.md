---
title: "BundleUpdateContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "사용자가 업데이트를 누를 때 신뢰된 Bundle resolver에 전달하는 실행 환경입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleUpdateContext.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:52](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L52)

사용자가 업데이트를 누를 때 신뢰된 Bundle resolver에 전달하는 실행 환경입니다.

## Properties

### arch

> `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L60)

업데이트 대상 프로세스의 CPU 아키텍처입니다.

### channel

> `readonly` **channel**: [`BundleReleaseChannel`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleReleaseChannel/"><code>BundleReleaseChannel</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:56](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L56)

업데이트를 조회할 현재 배포 채널입니다.

***

### currentVersion

> `readonly` **currentVersion**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:54](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L54)

현재 설치된 Bundle의 버전입니다. 업데이트 resolver가 비교에 사용할 수 있습니다.

***

### platform

> `readonly` **platform**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L58)

업데이트 대상 운영체제입니다.
