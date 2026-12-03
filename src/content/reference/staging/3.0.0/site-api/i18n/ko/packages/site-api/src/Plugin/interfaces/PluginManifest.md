---
title: "PluginManifest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "하나의 Plugin 디렉터리가 소유하는 파일시스템 manifest입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginManifest.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:191](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L191)

하나의 Plugin 디렉터리가 소유하는 파일시스템 manifest입니다.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

정의 위치: [packages/site-api/src/Plugin.ts:201](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L201)

호스트가 지원하는 API 계약 버전입니다. Bundle의 자체 배포 버전과 구분합니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:195](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L195)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### main

> `readonly` **main**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:203](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L203)

Plugin 디렉터리 기준의 컴파일된 JavaScript 진입 파일입니다.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:197](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L197)

사용자에게 표시하거나 해당 리소스를 식별할 이름입니다. id와 역할을 구분하세요.

***

### providerIds?

> `readonly` `optional` **providerIds?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:205](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L205)

Bundle 전체의 Provider를 대상으로 하는 Plugin이라면 생략합니다.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

정의 위치: [packages/site-api/src/Plugin.ts:193](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L193)

manifest 문서 형식의 버전입니다. 현재 지원 값과 일치해야 합니다.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:199](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L199)

해당 Bundle·Provider·Plugin의 배포 버전입니다. API 계약 버전과 구분합니다.
