---
title: "VideoLibrarySnapshot"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the video library snapshot contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/VideoLibrarySnapshot.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:899](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L899)

Describes the video library snapshot contract.

## Properties

### favoriteFolders

> `readonly` **favoriteFolders**: readonly [`VideoLibraryFolder`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/"><code>readonly VideoLibraryFolder[]</code></a></span>

Defined in: [src/Common/IPC.ts:905](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L905)

The favorite folders value.

### lastDirectory?

> `readonly` `optional` **lastDirectory?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:901](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L901)

The last directory value.

***

### locations

> `readonly` **locations**: readonly [`VideoLibraryLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryLocation/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryLocation/"><code>readonly VideoLibraryLocation[]</code></a></span>

Defined in: [src/Common/IPC.ts:903](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L903)

The locations value.

***

### recentFolders

> `readonly` **recentFolders**: readonly [`VideoLibraryFolder`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/"><code>readonly VideoLibraryFolder[]</code></a></span>

Defined in: [src/Common/IPC.ts:907](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L907)

The recent folders value.

***

### recentVideos

> `readonly` **recentVideos**: readonly [`VideoLibraryVideo`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryVideo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryVideo/"><code>readonly VideoLibraryVideo[]</code></a></span>

Defined in: [src/Common/IPC.ts:909](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L909)

The recent videos value.
