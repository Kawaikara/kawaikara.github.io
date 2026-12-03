---
title: "BundleInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the bundle info contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/BundleInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:398](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L398)

Describes the bundle info contract.

## Properties

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:404](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L404)

The description value.

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:424](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L424)

The error value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:400](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L400)

The ID value.

***

### kind

> `readonly` **kind**: `"bundle"` \| `"unknown"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown"><code>&quot;bundle&quot; | &quot;unknown&quot;</code></a></span>

Defined in: [src/Common/IPC.ts:412](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L412)

The kind value.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:402](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L402)

The name value.

***

### permissions

> `readonly` **permissions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:422](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L422)

The permissions value.

***

### pluginCount

> `readonly` **pluginCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:420](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L420)

The plugin count value.

***

### providerCount

> `readonly` **providerCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:418](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L418)

The provider count value.

***

### source

> `readonly` **source**: [`BundleSource`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleSource/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleSource/"><code>BundleSource</code></a></span>

Defined in: [src/Common/IPC.ts:414](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L414)

The source value.

***

### status

> `readonly` **status**: [`BundleStatus`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleStatus/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleStatus/"><code>BundleStatus</code></a></span>

Defined in: [src/Common/IPC.ts:416](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L416)

The status value.

***

### updatable

> `readonly` **updatable**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:408](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L408)

Whether the Bundle top-level manifest provides an update source.

***

### ~~updateUrl?~~

> `readonly` `optional` **updateUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:410](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L410)

#### Deprecated

Use updatable. Resolver-based updates do not expose a URL.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:406](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L406)

The version value.
