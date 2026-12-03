---
title: "ProviderSettingDescriptorBase"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "모든 설정 제어가 공유하는 저장 key와 사용자용 제목·설명입니다."
displayPath: "Provider/InternalDeclarations"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:118](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L118)

모든 설정 제어가 공유하는 저장 key와 사용자용 제목·설명입니다.

## Extended by

- [`ProviderBooleanSettingDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderBooleanSettingDescriptor/)
- [`ProviderItemListSettingDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderItemListSettingDescriptor/)
- [`ProviderSelectSettingDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSelectSettingDescriptor/)

## Properties

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L124)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L120)

설정 저장과 조회에 사용하는 안정적인 식별자입니다.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L122)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.
