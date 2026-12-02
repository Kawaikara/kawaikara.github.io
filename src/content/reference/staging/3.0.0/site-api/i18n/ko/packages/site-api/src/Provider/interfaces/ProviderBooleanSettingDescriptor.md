---
title: "ProviderBooleanSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "앱이 표시하고 저장하는 boolean 스위치의 기본값과 변경 시 재로딩 정책입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderBooleanSettingDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:128](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L128)

앱이 표시하고 저장하는 boolean 스위치의 기본값과 변경 시 재로딩 정책입니다.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:133](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L133)

저장된 값이 없을 때 스위치에 적용할 기본 boolean 값입니다.

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L124)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

***

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L120)

설정 저장과 조회에 사용하는 안정적인 식별자입니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`key`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#key)

***

### reloadOnChange?

> `readonly` `optional` **reloadOnChange?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:135](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L135)

값이 바뀌면 Provider를 새로 만들고 페이지를 다시 로드합니다.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L122)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`title`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#title)

***

### type

> `readonly` **type**: `"boolean"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>&quot;boolean&quot;</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:131](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L131)

설정 제어나 업데이트 방식 등 해당 합집합의 동작 종류입니다.
