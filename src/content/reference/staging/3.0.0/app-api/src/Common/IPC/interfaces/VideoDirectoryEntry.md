---
title: "VideoDirectoryEntry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the video directory entry contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/VideoDirectoryEntry.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:913](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L913)

Describes the video directory entry contract.

## Properties

### kind

> `readonly` **kind**: `"video"` \| `"directory"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;video&quot; | &quot;directory&quot;</code></span>

Defined in: [src/Common/IPC.ts:915](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L915)

The kind value.

### modifiedAt?

> `readonly` `optional` **modifiedAt?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:923](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L923)

The modified at value.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:917](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L917)

The name value.

***

### path

> `readonly` **path**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:919](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L919)

The path value.

***

### size?

> `readonly` `optional` **size?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:921](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L921)

The size value.
