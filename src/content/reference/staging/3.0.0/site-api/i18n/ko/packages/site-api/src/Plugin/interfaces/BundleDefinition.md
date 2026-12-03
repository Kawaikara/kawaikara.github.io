---
title: "BundleDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "설치 가능한 확장의 단위입니다. Provider, 루트 Plugin 또는 둘 다 포함할 수 있으며 하나 이상은 필요합니다. 루트 Plugin은 providerIds로 다른 Bundle의 Provider를 지정하거나 대상 목록을 생략해 모든 Provider에 적용합니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleDefinition.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:315](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L315)

설치 가능한 확장의 단위입니다. Provider, 루트 Plugin 또는 둘 다 포함할 수 있으며 하나 이상은 필요합니다. 루트 Plugin은 providerIds로 다른 Bundle의 Provider를 지정하거나 대상 목록을 생략해 모든 Provider에 적용합니다.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

정의 위치: [packages/site-api/src/Plugin.ts:331](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L331)

호스트가 지원하는 API 계약 버전입니다. Bundle의 자체 배포 버전과 구분합니다.

### browserProfiles?

> `readonly` `optional` **browserProfiles?**: readonly [`BundleBrowserProfileDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleBrowserProfileDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleBrowserProfileDescriptor/"><code>readonly BundleBrowserProfileDescriptor[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:337](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L337)

Bundle이 선언한 브라우저 프로필 목록입니다.

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:323](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L323)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:319](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L319)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### kind

> `readonly` **kind**: `"bundle"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bundle&quot;</code></span>

정의 위치: [packages/site-api/src/Plugin.ts:317](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L317)

구분 가능한 합집합에서 데이터 종류를 판별하는 태그입니다.

***

### locale?

> `readonly` `optional` **locale?**: [`BundleLocaleDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleLocaleDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleLocaleDescriptor/"><code>BundleLocaleDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:335](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L335)

지원 언어와 기본 언어를 지정하는 설정입니다.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:321](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L321)

사용자에게 표시하거나 해당 리소스를 식별할 이름입니다. id와 역할을 구분하세요.

***

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:333](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L333)

호스트에서 사용할 기능 권한 목록입니다. Provider 권한은 Bundle 범위 안에 있어야 합니다.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:341](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L341)

소유 범위에 등록할 Plugin 목록입니다.

***

### providers

> `readonly` **providers**: readonly [`ProviderDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderDefinition/"><code>readonly ProviderDefinition[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:339](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L339)

Bundle에 포함되는 Provider 정의 목록입니다. 적어도 하나가 필요합니다.

***

### update?

> `readonly` `optional` **update?**: [`BundleUpdateDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateDefinition/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateDefinition/"><code>BundleUpdateDefinition</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:327](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L327)

이 Bundle의 업데이트 위치 또는 resolver 정의입니다.

***

### ~~updateUrl?~~

> `readonly` `optional` **updateUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:329](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L329)

#### Deprecated

대신 update를 사용하세요.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:325](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L325)

해당 Bundle·Provider·Plugin의 배포 버전입니다. API 계약 버전과 구분합니다.
