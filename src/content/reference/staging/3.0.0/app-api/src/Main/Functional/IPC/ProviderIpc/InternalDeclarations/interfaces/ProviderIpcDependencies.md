---
title: "ProviderIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by provider IPC only."
displayPath: "Main/Functional/IPC/ProviderIpc/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/IPC/ProviderIpc/InternalDeclarations/interfaces/ProviderIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/ProviderIpc.ts:7](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/ProviderIpc.ts#L7)

Dependencies used by provider IPC only.

## Properties

### sites

> `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Functional/IPC/ProviderIpc.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/ProviderIpc.ts#L9)

Application-scoped sites dependency.

### viewerRuntime

> `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"site"` \| `"viewer"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;site&quot; | &quot;viewer&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/IPC/ProviderIpc.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/ProviderIpc.ts#L11)

Application-scoped viewerRuntime dependency.
