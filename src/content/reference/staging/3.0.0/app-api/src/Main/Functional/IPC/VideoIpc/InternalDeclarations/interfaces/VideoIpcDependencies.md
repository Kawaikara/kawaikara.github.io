---
title: "VideoIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by video IPC only."
displayPath: "Main/Functional/IPC/VideoIpc/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/IPC/VideoIpc/InternalDeclarations/interfaces/VideoIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/VideoIpc.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/VideoIpc.ts#L11)

Dependencies used by video IPC only.

## Properties

### preferences

> `readonly` **preferences**: [`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/"><code>PreferenceManager</code></a></span>

Defined in: [src/Main/Functional/IPC/VideoIpc.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/VideoIpc.ts#L19)

Application-scoped preferences dependency.

### sites

> `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Functional/IPC/VideoIpc.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/VideoIpc.ts#L15)

Application-scoped sites dependency.

***

### videoLibrary

> `readonly` **videoLibrary**: [`VideoLibraryManager`](/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/"><code>VideoLibraryManager</code></a></span>

Defined in: [src/Main/Functional/IPC/VideoIpc.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/VideoIpc.ts#L17)

Application-scoped videoLibrary dependency.

***

### viewerRuntime

> `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"video"` \| `"viewer"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;video&quot; | &quot;viewer&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/IPC/VideoIpc.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/VideoIpc.ts#L13)

Application-scoped viewerRuntime dependency.
