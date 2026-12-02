---
title: "DevelopmentBundleProjectInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the development bundle project info contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/DevelopmentBundleProjectInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:476](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L476)

Describes the development bundle project info contract.

## Properties

### bundleId?

> `readonly` `optional` **bundleId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:486](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L486)

The bundle ID value.

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:496](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L496)

The error value.

***

### hotReload

> `readonly` **hotReload**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:488](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L488)

Whether the hot reload option is enabled.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:478](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L478)

The ID value.

***

### lastBuiltAt?

> `readonly` `optional` **lastBuiltAt?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:494](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L494)

The last built at value.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:480](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L480)

The name value.

***

### outputDirectory

> `readonly` **outputDirectory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:484](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L484)

The output directory value.

***

### projectPath

> `readonly` **projectPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:482](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L482)

The project path value.

***

### revision?

> `readonly` `optional` **revision?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:492](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L492)

The revision value.

***

### status

> `readonly` **status**: [`DevelopmentBundleStatus`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleStatus/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleStatus/"><code>DevelopmentBundleStatus</code></a></span>

Defined in: [src/Common/IPC.ts:490](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L490)

The status value.
