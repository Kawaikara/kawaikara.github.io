---
title: "ApplicationIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by application IPC only."
displayPath: "Main/Functional/IPC/ApplicationIpc/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/IPC/ApplicationIpc/InternalDeclarations/interfaces/ApplicationIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/ApplicationIpc.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/ApplicationIpc.ts#L21)

Dependencies used by application IPC only.

## Properties

### data

> `readonly` **data**: [`ApplicationDataManager`](/api/staging/3.0.0/app/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager/"><code>ApplicationDataManager</code></a></span>

Defined in: [src/Main/Functional/IPC/ApplicationIpc.ts:25](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/ApplicationIpc.ts#L25)

Application-scoped data dependency.

### logging

> `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/IPC/ApplicationIpc.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/ApplicationIpc.ts#L23)

Application-scoped logging dependency.

***

### preferences

> `readonly` **preferences**: [`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/"><code>PreferenceManager</code></a></span>

Defined in: [src/Main/Functional/IPC/ApplicationIpc.ts:27](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/ApplicationIpc.ts#L27)

Application-scoped preferences dependency.
