---
title: "ProviderSettingCategoryDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "관련 설정을 하나의 제목과 설명 아래 묶는 카테고리입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderSettingCategoryDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:172](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L172)

관련 설정을 하나의 제목과 설명 아래 묶는 카테고리입니다.

## Properties

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:178](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L178)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:174](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L174)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### settings

> `readonly` **settings**: readonly [`ProviderSettingDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettingDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettingDescriptor/"><code>readonly ProviderSettingDescriptor[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:180](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L180)

사용자에게 표시하고 저장할 설정 제어 목록입니다.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:176](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L176)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.
