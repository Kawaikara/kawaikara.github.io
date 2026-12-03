---
title: "ProviderItemListSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "게시자 차단 목록처럼 항목 배열을 표시하는 설정입니다. 비어 있을 때의 안내 문구를 지정할 수 있습니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderItemListSettingDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:139](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L139)

게시자 차단 목록처럼 항목 배열을 표시하는 설정입니다. 비어 있을 때의 안내 문구를 지정할 수 있습니다.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L124)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

### emptyText?

> `readonly` `optional` **emptyText?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:144](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L144)

항목이 없는 목록에 표시할 안내 문구입니다.

***

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L120)

설정 저장과 조회에 사용하는 안정적인 식별자입니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`key`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#key)

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L122)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`title`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#title)

***

### type

> `readonly` **type**: `"item-list"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;item-list&quot;</code></span>

정의 위치: [packages/site-api/src/Provider.ts:142](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L142)

설정 제어나 업데이트 방식 등 해당 합집합의 동작 종류입니다.
