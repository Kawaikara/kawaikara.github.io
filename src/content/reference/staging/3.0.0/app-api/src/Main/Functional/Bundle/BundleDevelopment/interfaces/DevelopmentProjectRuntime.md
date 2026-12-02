---
title: "DevelopmentProjectRuntime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the development project runtime contract."
displayPath: "Main/Functional/Bundle/BundleDevelopment"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L31)

Describes the development project runtime contract.

## Properties

### buildChain

> **buildChain**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:59](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L59)

The build chain value.

### bundleId?

> `optional` **bundleId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L41)

The bundle ID value.

***

### config?

> `optional` **config?**: [`ResolvedBundleProjectConfig`](/api/staging/3.0.0/app/Development/BundleProjectConfig/interfaces/ResolvedBundleProjectConfig/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Development/BundleProjectConfig/interfaces/ResolvedBundleProjectConfig/"><code>ResolvedBundleProjectConfig</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:53](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L53)

The config value.

***

### debounceTimer?

> `optional` **debounceTimer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:57](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L57)

The debounce timer value.

***

### error?

> `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:51](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L51)

The error value.

***

### hotReload

> **hotReload**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L39)

Whether the hot reload option is enabled.

***

### id

> **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L33)

The ID value.

***

### lastBuiltAt?

> `optional` **lastBuiltAt?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L49)

The last built at value.

***

### name

> **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L37)

The name value.

***

### outputDirectory

> **outputDirectory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L43)

The output directory value.

***

### projectPath

> **projectPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L35)

The project path value.

***

### revision?

> `optional` **revision?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L47)

The revision value.

***

### status

> **status**: [`DevelopmentBundleStatus`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleStatus/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleStatus/"><code>DevelopmentBundleStatus</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L45)

The status value.

***

### watchers

> **watchers**: `FSWatcher`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>FSWatcher[]</code></span>

Defined in: [src/Main/Functional/Bundle/BundleDevelopment.ts:55](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleDevelopment.ts#L55)

The watchers value.
