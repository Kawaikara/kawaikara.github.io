---
title: "BrowserProfileInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the browser profile info contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/BrowserProfileInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:339](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L339)

Describes the browser profile info contract.

## Properties

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:345](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L345)

The description value.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:341](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L341)

Globally unique runtime id, such as plugin:<plugin-id>:<profile-id>.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:343](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L343)

The name value.

***

### persistent

> `readonly` **persistent**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:347](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L347)

Whether the persistent option is enabled.

***

### pluginId?

> `readonly` `optional` **pluginId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:351](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L351)

The plugin ID value.

***

### pluginName?

> `readonly` `optional` **pluginName?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:353](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L353)

The plugin name value.

***

### source

> `readonly` **source**: [`BrowserProfileSource`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BrowserProfileSource/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/BrowserProfileSource/"><code>BrowserProfileSource</code></a></span>

Defined in: [src/Common/IPC.ts:349](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L349)

The source value.
