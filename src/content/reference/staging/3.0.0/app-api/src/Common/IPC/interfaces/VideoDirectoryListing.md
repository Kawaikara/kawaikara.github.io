---
title: "VideoDirectoryListing"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the video directory listing contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/VideoDirectoryListing.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:927](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L927)

Describes the video directory listing contract.

## Properties

### directory

> `readonly` **directory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:929](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L929)

The directory value.

### displayName

> `readonly` **displayName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:931](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L931)

The display name value.

***

### entries

> `readonly` **entries**: readonly [`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/"><code>readonly VideoDirectoryEntry[]</code></a></span>

Defined in: [src/Common/IPC.ts:935](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L935)

The entries value.

***

### parent?

> `readonly` `optional` **parent?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:933](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L933)

The parent value.
