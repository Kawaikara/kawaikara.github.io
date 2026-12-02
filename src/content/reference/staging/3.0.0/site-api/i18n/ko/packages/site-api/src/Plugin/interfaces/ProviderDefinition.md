---
title: "ProviderDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Provider 디렉터리 하나와 manifest 진입점에서 읽은 코드를 묶은 정의입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/ProviderDefinition.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:269](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L269)

Provider 디렉터리 하나와 manifest 진입점에서 읽은 코드를 묶은 정의입니다.

## Properties

### localization?

> `readonly` `optional` **localization?**: `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, Readonly&lt;Record&lt;string, string&gt;&gt;&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:275](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L275)

descriptors.locale.resource에서 읽어 검증한 번역 문구입니다.

### manifest

> `readonly` **manifest**: [`ProviderManifest`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderManifest/"><code>ProviderManifest</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:271](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L271)

소유 디렉터리에서 읽은 설치·식별 메타데이터입니다.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:277](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L277)

이 Provider 아래에 위치하며 해당 Provider에만 적용되는 Plugin 목록입니다.

***

### provider

> `readonly` **provider**: [`ProviderConstructor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderConstructor/"><code>ProviderConstructor</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:273](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L273)

해당 정의의 Provider 생성자 또는 활성화 context입니다. 선언된 타입에 따라 사용하세요.
