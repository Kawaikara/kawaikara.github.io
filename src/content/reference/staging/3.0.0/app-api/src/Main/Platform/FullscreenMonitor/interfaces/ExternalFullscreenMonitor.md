---
title: "ExternalFullscreenMonitor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Monitors platform fullscreen state without exposing platform details to callers."
displayPath: "Main/Platform/FullscreenMonitor"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Platform/FullscreenMonitor.ts:7](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L7)

Monitors platform fullscreen state without exposing platform details to callers.

## Properties

### supported

> `readonly` **supported**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Platform/FullscreenMonitor.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L9)

Whether this platform requires explicit external fullscreen monitoring.

## Methods

### getYieldTarget()

> **getYieldTarget**(`applicationWindow`): `string` \| `undefined`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L20)

Returns a yield anchor unless a retained explicit viewer activation still takes precedence.

#### Parameters

##### applicationWindow

`BrowserWindow`

#### Returns

`string` \| `undefined`

### isAlwaysOnTopApplied()

> **isAlwaysOnTopApplied**(`applicationWindow`): `boolean` \| `undefined`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:18](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L18)

Returns the platform-observed topmost state when it is available.

#### Parameters

##### applicationWindow

`BrowserWindow`

#### Returns

`boolean` \| `undefined`

***

### refresh()

> **refresh**(`applicationWindow`): `boolean`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L16)

Re-evaluates and returns the current state.

#### Parameters

##### applicationWindow

`BrowserWindow`

#### Returns

`boolean`

***

### start()

> **start**(`applicationWindow`, `onChanged`): `boolean`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L11)

Starts monitoring and returns the current state.

#### Parameters

##### applicationWindow

`BrowserWindow`

##### onChanged

[`ExternalFullscreenChanged`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/type-aliases/ExternalFullscreenChanged/)

#### Returns

`boolean`

***

### stop()

> **stop**(): `void`

Defined in: [src/Main/Platform/FullscreenMonitor.ts:22](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/FullscreenMonitor.ts#L22)

Stops monitoring and releases native resources.

#### Returns

`void`
