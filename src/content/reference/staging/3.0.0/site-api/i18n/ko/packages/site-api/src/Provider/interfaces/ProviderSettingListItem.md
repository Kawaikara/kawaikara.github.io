---
title: "ProviderSettingListItem"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "목록 설정에 저장하는 항목의 안정적 id와 표시 라벨·설명·이미지입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderSettingListItem.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:106](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L106)

목록 설정에 저장하는 항목의 안정적 id와 표시 라벨·설명·이미지입니다.

## Properties

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:112](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L112)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:108](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L108)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### imageUrl?

> `readonly` `optional` **imageUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:114](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L114)

항목의 표시용 이미지 URL입니다.

***

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:110](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L110)

사용자에게 표시할 항목 문구입니다.
