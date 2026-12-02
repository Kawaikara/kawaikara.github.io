---
title: "InitializedApplication"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the initialized application contract."
displayPath: "Main/Functional/App/ApplicationInitialization"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/App/ApplicationInitialization/interfaces/InitializedApplication.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L28)

Describes the initialized application contract.

## Extends

- [`PreInitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/)

## Properties

### applicationLog

> `readonly` **applicationLog**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/App/ApplicationPreInitialization.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationPreInitialization.ts#L13)

The application log value.

#### Inherited from

[`PreInitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/).[`applicationLog`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/#applicationlog)

### development

> `readonly` **development**: [`BundleDevelopmentManager`](/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/"><code>BundleDevelopmentManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:30](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L30)

The development value.

***

### ipc

> `readonly` **ipc**: [`IpcManager`](/api/staging/3.0.0/app/Main/Manager/IPCManager/classes/IpcManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/IPCManager/classes/IpcManager/"><code>IpcManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:34](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L34)

The IPC value.

***

### logging

> `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationPreInitialization.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationPreInitialization.ts#L15)

The logging value.

#### Inherited from

[`PreInitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/).[`logging`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/#logging)

***

### preferenceFilePath

> `readonly` **preferenceFilePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationPreInitialization.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationPreInitialization.ts#L17)

The preference file path value.

#### Inherited from

[`PreInitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/).[`preferenceFilePath`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/#preferencefilepath)

***

### preferences

> `readonly` **preferences**: [`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/"><code>PreferenceManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:36](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L36)

The preferences value.

***

### shortcuts

> `readonly` **shortcuts**: [`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/"><code>ShortcutManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:38](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L38)

The shortcuts value.

***

### sites

> `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L40)

The sites value.

***

### social

> `readonly` **social**: [`SocialManager`](/api/staging/3.0.0/app/Main/Manager/SocialManager/classes/SocialManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/SocialManager/classes/SocialManager/"><code>SocialManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L32)

Shared social integrations and View-facing actions.

***

### updates

> `readonly` **updates**: [`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/"><code>UpdateManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L42)

The updates value.

***

### videoLibrary

> `readonly` **videoLibrary**: [`VideoLibraryManager`](/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/"><code>VideoLibraryManager</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L46)

Local video validation and library persistence.

***

### viewerRuntime

> `readonly` **viewerRuntime**: [`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>ViewerRuntime</code></a></span>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L44)

The Windows value.

## Methods

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ApplicationInitialization.ts#L48)

Releases the operation.

#### Returns

`Promise`\<`void`\>
