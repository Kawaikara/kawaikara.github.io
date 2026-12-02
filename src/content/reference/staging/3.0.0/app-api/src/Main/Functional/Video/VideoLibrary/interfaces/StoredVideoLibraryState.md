---
title: "StoredVideoLibraryState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the stored video library state contract."
displayPath: "Main/Functional/Video/VideoLibrary"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Video/VideoLibrary/interfaces/StoredVideoLibraryState.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Video/VideoLibrary.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoLibrary.ts#L47)

Describes the stored video library state contract.

## Properties

### lastDirectory?

> `readonly` `optional` **lastDirectory?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoLibrary.ts#L51)

The last directory value.

### recentFolders

> `readonly` **recentFolders**: readonly [`VideoLibraryFolder`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/"><code>readonly VideoLibraryFolder[]</code></a></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:53](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoLibrary.ts#L53)

The recent folders value.

***

### recentVideos

> `readonly` **recentVideos**: readonly [`VideoLibraryVideo`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryVideo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryVideo/"><code>readonly VideoLibraryVideo[]</code></a></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:55](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoLibrary.ts#L55)

The recent videos value.

***

### version

> `readonly` **version**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoLibrary.ts#L49)

The version value.
