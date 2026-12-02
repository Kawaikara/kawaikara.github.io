---
title: "WindowIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by window IPC only."
displayPath: "Main/Functional/IPC/WindowIpc/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/IPC/WindowIpc/InternalDeclarations/interfaces/WindowIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/WindowIpc.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/WindowIpc.ts#L8)

Dependencies used by window IPC only.

## Properties

### updates

> `readonly` **updates**: [`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/"><code>UpdateManager</code></a></span>

Defined in: [src/Main/Functional/IPC/WindowIpc.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/WindowIpc.ts#L15)

Application-scoped updates dependency.

### viewerRuntime

> `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"diagnostics"` \| `"input"` \| `"pip"` \| `"viewer"` \| `"windows"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;diagnostics&quot; | &quot;input&quot; | &quot;pip&quot; | &quot;viewer&quot; | &quot;windows&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/IPC/WindowIpc.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/WindowIpc.ts#L10)

Application-scoped viewerRuntime dependency.
