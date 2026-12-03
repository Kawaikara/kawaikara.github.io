---
title: "CapabilityToken\\"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "활성 Provider 하나 안에서 공유하는 버전과 타입이 있는 서비스 계약입니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/CapabilityToken.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L16)

활성 Provider 하나 안에서 공유하는 버전과 타입이 있는 서비스 계약입니다.

## Type Parameters

### T

`T` *extends* `object`

## Properties

### contract?

> `readonly` `optional` **contract?**: `T`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>T</code></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L22)

컴파일 시 계약 타입을 연결하는 표시입니다. 런타임에서는 읽지 않습니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:18](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L18)

이름 공간을 포함한 안정적인 계약 식별자입니다.

***

### version

> `readonly` **version**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L20)

호환되지 않는 계약은 다른 버전을 사용해야 합니다.
