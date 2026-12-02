---
title: "ProviderSelectSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "앱에서 단일 선택 설정 UI를 만들기 위한 key·기본값·선택지 선언입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderSelectSettingDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:148](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L148)

앱에서 단일 선택 설정 UI를 만들기 위한 key·기본값·선택지 선언입니다.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:153](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L153)

저장된 값이 없거나 유효하지 않을 때 사용하는 값입니다.

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L124)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

***

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L120)

설정 저장과 조회에 사용하는 안정적인 식별자입니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`key`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#key)

***

### options

> `readonly` **options**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:155](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L155)

저장용 식별자와 Bundle에서 번역한 표시 이름 목록입니다.

***

### reloadOnChange?

> `readonly` `optional` **reloadOnChange?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:162](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L162)

문서 패치를 기존 페이지에 적용하기 어려울 때 재로딩을 요청하는 선택적 동작입니다.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L122)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`title`](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#title)

***

### type

> `readonly` **type**: `"select"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;select&quot;</code></span>

정의 위치: [packages/site-api/src/Provider.ts:151](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L151)

앱이 표시하는 단일 선택 설정입니다.
