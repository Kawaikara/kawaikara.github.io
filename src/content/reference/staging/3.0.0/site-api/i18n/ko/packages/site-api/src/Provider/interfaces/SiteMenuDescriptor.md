---
title: "SiteMenuDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "앱 메뉴에서 Provider를 표시할 카테고리·순서·아이콘·패널 선언입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteMenuDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L40)

앱 메뉴에서 Provider를 표시할 카테고리·순서·아이콘·패널 선언입니다.

## Properties

### category

> `readonly` **category**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L42)

앱 메뉴에서 Provider를 묶을 카테고리 이름입니다.

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L46)

앱 메뉴에 표시할 Provider 아이콘 주소입니다.

***

### order?

> `readonly` `optional` **order?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L44)

동일 영역 안에서 표시 순서를 결정하는 정렬 값입니다.

***

### ~~panel?~~

> `readonly` `optional` **panel?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L48)

#### Deprecated

internal PluginView descriptor를 지정한 panels를 사용하세요.

***

### panels?

> `readonly` `optional` **panels?**: readonly [`PluginViewPanelDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/PluginViewPanelDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/PluginViewPanelDescriptor/"><code>readonly PluginViewPanelDescriptor[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L50)

현재 Provider가 선택된 동안 공용 PluginView 영역에 표시할 패널입니다.
