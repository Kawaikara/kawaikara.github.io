---
title: "BundlesIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by bundles IPC only."
displayPath: "Main/Functional/IPC/BundlesIpc/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/IPC/BundlesIpc/InternalDeclarations/interfaces/BundlesIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/BundlesIpc.ts:11](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/BundlesIpc.ts#L11)

Dependencies used by bundles IPC only.

## Properties

### bundles

> `readonly` **bundles**: [`BundleManager`](/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/"><code>BundleManager</code></a></span>

Defined in: [src/Main/Functional/IPC/BundlesIpc.ts:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/BundlesIpc.ts#L13)

Application-scoped bundles dependency.

### development

> `readonly` **development**: [`BundleDevelopmentManager`](/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/"><code>BundleDevelopmentManager</code></a></span>

Defined in: [src/Main/Functional/IPC/BundlesIpc.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/BundlesIpc.ts#L17)

Application-scoped development dependency.

***

### sites

> `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Functional/IPC/BundlesIpc.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/BundlesIpc.ts#L15)

Application-scoped sites dependency.

***

### viewerRuntime

> `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"viewer"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;viewer&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/IPC/BundlesIpc.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/BundlesIpc.ts#L19)

Application-scoped viewerRuntime dependency.
