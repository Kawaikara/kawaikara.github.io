---
title: "PluginMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Plugin의 식별자, 활성화 설정, 기능 설정, 적용 Provider와 패널을 선언합니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginMetadata.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:99](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L99)

Plugin의 식별자, 활성화 설정, 기능 설정, 적용 Provider와 패널을 선언합니다.

## Properties

### activation?

> `readonly` `optional` **activation?**: [`ProviderBooleanSettingDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderBooleanSettingDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderBooleanSettingDescriptor/"><code>ProviderBooleanSettingDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:101](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L101)

번역 가능한 활성화 스위치입니다. key를 생략하면 plugins.<id>.enabled를 사용합니다.

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:109](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L109)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:105](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L105)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:107](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L107)

사용자에게 표시하거나 해당 리소스를 식별할 이름입니다. id와 역할을 구분하세요.

***

### panels?

> `readonly` `optional` **panels?**: readonly [`PluginViewPanelDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/PluginViewPanelDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/PluginViewPanelDescriptor/"><code>readonly PluginViewPanelDescriptor[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:113](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L113)

선택한 Provider의 공용 PluginView 영역에 추가할 sandbox 패널입니다.

***

### providerIds?

> `readonly` `optional` **providerIds?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:111](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L111)

생략하면 Bundle 루트 Plugin을 모든 Provider에 활성화합니다.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`ProviderSettingDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettingDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettingDescriptor/"><code>readonly ProviderSettingDescriptor[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:103](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L103)

Provider별로 저장하는 Plugin 소유 설정입니다. key는 중복될 수 없습니다.
