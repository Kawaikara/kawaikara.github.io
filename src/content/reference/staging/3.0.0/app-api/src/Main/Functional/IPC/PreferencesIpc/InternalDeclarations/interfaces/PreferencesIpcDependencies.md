---
title: "PreferencesIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by preferences IPC only."
displayPath: "Main/Functional/IPC/PreferencesIpc/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/IPC/PreferencesIpc/InternalDeclarations/interfaces/PreferencesIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L21)

Dependencies used by preferences IPC only.

## Properties

### development

> `readonly` **development**: [`BundleDevelopmentManager`](/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/"><code>BundleDevelopmentManager</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L38)

Application-scoped development dependency.

### logging

> `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L30)

Application-scoped logging dependency.

***

### preferences

> `readonly` **preferences**: [`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/"><code>PreferenceManager</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L23)

Application-scoped preferences dependency.

***

### shortcuts

> `readonly` **shortcuts**: [`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/"><code>ShortcutManager</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L32)

Application-scoped shortcuts dependency.

***

### sites

> `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L34)

Application-scoped sites dependency.

***

### updates

> `readonly` **updates**: [`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/"><code>UpdateManager</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L36)

Application-scoped updates dependency.

***

### viewerRuntime

> `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"diagnostics"` \| `"pip"` \| `"viewer"` \| `"windows"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;diagnostics&quot; | &quot;pip&quot; | &quot;viewer&quot; | &quot;windows&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/IPC/PreferencesIpc.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/PreferencesIpc.ts#L25)

Application-scoped viewerRuntime dependency.
