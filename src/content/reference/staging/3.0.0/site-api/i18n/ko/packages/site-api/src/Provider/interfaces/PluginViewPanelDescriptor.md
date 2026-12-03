---
title: "PluginViewPanelDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "패널 식별자, 표시 제목, 정렬 순서와 렌더링할 내용을 선언합니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/PluginViewPanelDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L69)

패널 식별자, 표시 제목, 정렬 순서와 렌더링할 내용을 선언합니다.

## Properties

### content

> `readonly` **content**: [`PluginViewPanelContent`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/PluginViewPanelContent/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/PluginViewPanelContent/"><code>PluginViewPanelContent</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L77)

패널이 표시할 내부 view 또는 HTML 문서입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L71)

소유 Provider 또는 Plugin 안에서 고유한 안정적 id입니다.

***

### order?

> `readonly` `optional` **order?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:75](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L75)

동일 영역 안에서 표시 순서를 결정하는 정렬 값입니다.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:73](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L73)

표시 제목입니다. 선택에는 범위가 있는 id를 사용하므로 제목은 중복될 수 있습니다.
