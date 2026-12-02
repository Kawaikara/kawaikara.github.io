---
title: "UnsupportedExternalFullscreenMonitor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "No-op implementation for platforms whose native window policy handles fullscreen."
displayPath: "Main/Platform/FullscreenMonitor"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/FullscreenMonitor/classes/UnsupportedExternalFullscreenMonitor.md"
symbolKind: "Class"
---
Defined in: [src/Main/Platform/FullscreenMonitor.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L26)

No-op implementation for platforms whose native window policy handles fullscreen.

## Implements

- [`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/)

## Constructors

### Constructor

> **new UnsupportedExternalFullscreenMonitor**(): `UnsupportedExternalFullscreenMonitor`

#### Returns

`UnsupportedExternalFullscreenMonitor`

## Properties

### supported

> `readonly` **supported**: `false` = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>false</code></span>

Defined in: [src/Main/Platform/FullscreenMonitor.ts:30](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L30)

Whether this platform requires explicit external fullscreen monitoring.

#### Implementation of

[`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/).[`supported`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/#supported)

## Methods

### getYieldTarget()

> **getYieldTarget**(`_applicationWindow`): `string` \| `undefined`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:53](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L53)

Native platform window policy needs no explicit restacking anchor.

#### Parameters

##### \_applicationWindow

`BrowserWindow`

#### Returns

`string` \| `undefined`

#### Implementation of

[`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/).[`getYieldTarget`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/#getyieldtarget)

### isAlwaysOnTopApplied()

> **isAlwaysOnTopApplied**(`_applicationWindow`): `boolean` \| `undefined`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L46)

Returns no platform state when explicit monitoring is unsupported.

#### Parameters

##### \_applicationWindow

`BrowserWindow`

#### Returns

`boolean` \| `undefined`

#### Implementation of

[`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/).[`isAlwaysOnTopApplied`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/#isalwaysontopapplied)

***

### refresh()

> **refresh**(`_applicationWindow`): `boolean`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L41)

Re-evaluates and returns the current state.

#### Parameters

##### \_applicationWindow

`BrowserWindow`

#### Returns

`boolean`

#### Implementation of

[`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/).[`refresh`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/#refresh)

***

### start()

> **start**(`_applicationWindow`, `_onChanged`): `boolean`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L33)

Starts monitoring and returns the current state.

#### Parameters

##### \_applicationWindow

`BrowserWindow`

##### \_onChanged

[`ExternalFullscreenChanged`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/type-aliases/ExternalFullscreenChanged/)

#### Returns

`boolean`

#### Implementation of

[`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/).[`start`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/#start)

***

### stop()

> **stop**(): `void`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L58)

Stops monitoring and releases native resources.

#### Returns

`void`

#### Implementation of

[`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/).[`stop`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/#stop)
