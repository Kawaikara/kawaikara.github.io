---
title: "IpcManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Explicit composition and lifetime owner for feature-specific IPC connections."
displayPath: "Main/Manager/IPCManager"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Manager/IPCManager/classes/IpcManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/IPCManager.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L34)

Explicit composition and lifetime owner for feature-specific IPC connections.

## Constructors

### Constructor

> **new IpcManager**(`bundles`, `sites`, `viewerRuntime`, `preferences`, `social`, `updates`, `shortcuts`, `videoLibrary`, `logging`, `data`, `development`, `externalApps?`): `IpcManager`

Defined in: [src/Main/Manager/IPCManager.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L41)

Receives app-scoped services without owning their lifetimes.

#### Parameters

##### bundles

[`BundleManager`](/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/)

The bundles value.

##### sites

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

The sites value.

##### viewerRuntime

[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/)

The Windows value.

##### preferences

[`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)

The preferences value.

##### social

[`SocialManager`](/api/staging/3.0.0/app/Main/Manager/SocialManager/classes/SocialManager/)

Shared social actions.

##### updates

[`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)

The updates value.

##### shortcuts

[`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)

The shortcuts value.

##### videoLibrary

[`VideoLibraryManager`](/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/)

The video library value.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

The logging value.

##### data

[`ApplicationDataManager`](/api/staging/3.0.0/app/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager/)

The data value.

##### development

[`BundleDevelopmentManager`](/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/)

The development value.

##### externalApps?

[`ExternalAppManager`](/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/)

External adapter registration authority, never exposed to site frames.

#### Returns

`IpcManager`

## Properties

### bundles

> `private` `readonly` **bundles**: [`BundleManager`](/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/"><code>BundleManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:43](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L43)

The bundles value.

### connections

> `private` `readonly` **connections**: [`DisposeIpc`](/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/)[] = `[]`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/"><code>DisposeIpc[]</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L36)

Successfully connected features, disposed in reverse order.

***

### data

> `private` `readonly` **data**: [`ApplicationDataManager`](/api/staging/3.0.0/app/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager/"><code>ApplicationDataManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:61](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L61)

The data value.

***

### development

> `private` `readonly` **development**: [`BundleDevelopmentManager`](/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/"><code>BundleDevelopmentManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:63](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L63)

The development value.

***

### externalApps?

> `private` `readonly` `optional` **externalApps?**: [`ExternalAppManager`](/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/"><code>ExternalAppManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L65)

External adapter registration authority, never exposed to site frames.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L59)

The logging value.

***

### preferences

> `private` `readonly` **preferences**: [`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/"><code>PreferenceManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L49)

The preferences value.

***

### shortcuts

> `private` `readonly` **shortcuts**: [`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/"><code>ShortcutManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:55](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L55)

The shortcuts value.

***

### sites

> `private` `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L45)

The sites value.

***

### social

> `private` `readonly` **social**: [`SocialManager`](/api/staging/3.0.0/app/Main/Manager/SocialManager/classes/SocialManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/SocialManager/classes/SocialManager/"><code>SocialManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:51](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L51)

Shared social actions.

***

### updates

> `private` `readonly` **updates**: [`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/"><code>UpdateManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:53](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L53)

The updates value.

***

### videoLibrary

> `private` `readonly` **videoLibrary**: [`VideoLibraryManager`](/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/"><code>VideoLibraryManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:57](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L57)

The video library value.

***

### viewerRuntime

> `private` `readonly` **viewerRuntime**: [`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>ViewerRuntime</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:47](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L47)

The Windows value.

***

### webExtension?

> `private` `optional` **webExtension?**: [`WebExtensionManager`](/api/staging/3.0.0/app/Main/Manager/WebExtensionManager/classes/WebExtensionManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/WebExtensionManager/classes/WebExtensionManager/"><code>WebExtensionManager</code></a></span>

Defined in: [src/Main/Manager/IPCManager.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L38)

Optional bridge resolved lazily by the WebExtension connection.

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [src/Main/Manager/IPCManager.ts:178](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L178)

Releases feature handlers, listeners, subscriptions, and pending timers.

#### Returns

`void`

***

### initialize()

> **initialize**(): `void`

Defined in: [src/Main/Manager/IPCManager.ts:74](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L74)

Connects each feature once; a partial failure rolls back earlier groups.

#### Returns

`void`

***

### setWebExtensionManager()

> **setWebExtensionManager**(`manager`): `void`

Defined in: [src/Main/Manager/IPCManager.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/IPCManager.ts#L69)

Supplies the browser bridge before or after IPC registration.

#### Parameters

##### manager

[`WebExtensionManager`](/api/staging/3.0.0/app/Main/Manager/WebExtensionManager/classes/WebExtensionManager/)

#### Returns

`void`
