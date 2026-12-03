---
title: "LogsIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by logs IPC only."
displayPath: "Main/Functional/IPC/LogsIpc/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/IPC/LogsIpc/InternalDeclarations/interfaces/LogsIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/LogsIpc.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/LogsIpc.ts#L17)

Dependencies used by logs IPC only.

## Properties

### logging

> `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/IPC/LogsIpc.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/LogsIpc.ts#L19)

Application-scoped logging dependency.

### preferences

> `readonly` **preferences**: [`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/"><code>PreferenceManager</code></a></span>

Defined in: [src/Main/Functional/IPC/LogsIpc.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/LogsIpc.ts#L23)

Application-scoped preferences dependency.

***

### viewerRuntime

> `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"diagnostics"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;diagnostics&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/IPC/LogsIpc.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/LogsIpc.ts#L21)

Application-scoped viewerRuntime dependency.
