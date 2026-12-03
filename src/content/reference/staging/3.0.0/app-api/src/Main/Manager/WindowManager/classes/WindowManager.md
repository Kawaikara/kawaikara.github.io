---
title: "WindowManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns native window geometry and presentation independently of application composition."
displayPath: "Main/Manager/WindowManager"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Manager/WindowManager/classes/WindowManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/WindowManager.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L24)

Owns native window geometry and presentation independently of application composition.

## Constructors

### Constructor

> **new WindowManager**(`logging`): `WindowManager`

Defined in: [src/Main/Manager/WindowManager.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L28)

Connects only the capabilities used by this owner.

#### Parameters

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

#### Returns

`WindowManager`

## Properties

### appAlwaysOnTop

> **appAlwaysOnTop**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L38)

The app always on top value.

### appWindowLastPosition?

> `optional` **appWindowLastPosition?**: [`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/"><code>AppWindowLastPosition</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:62](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L62)

Last normal position loaded from preferences.

***

### appWindowPositionRecorder?

> `optional` **appWindowPositionRecorder?**: (`position`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(position) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L65)

Persists the normal app position before native teardown.

#### Parameters

##### position

[`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/)

#### Returns

`Promise`\<`void`\>

***

### appWindowPreference

> **appWindowPreference**: [`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/) = `DEFAULT_APP_WINDOW`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/"><code>AppWindowPreference</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L59)

Startup policy is configured before the native window is created.

***

### externalFullscreenBlocksAlwaysOnTop

> **externalFullscreenBlocksAlwaysOnTop**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L44)

Whether external fullscreen currently blocks the requested AOT state.

***

### externalFullscreenMonitor

> `readonly` **externalFullscreenMonitor**: [`ExternalFullscreenMonitor`](/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Platform/FullscreenMonitor/interfaces/ExternalFullscreenMonitor/"><code>ExternalFullscreenMonitor</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L41)

The platform implementation of external fullscreen monitoring.

***

### externalFullscreenMonitoring

> **externalFullscreenMonitoring**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:47](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L47)

Whether the external fullscreen monitor is running.

***

### externalFullscreenRefreshTimer?

> `optional` **externalFullscreenRefreshTimer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Manager/WindowManager.ts:53](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L53)

The pending event-driven external fullscreen refresh.

***

### externalFullscreenSettleTimer?

> `optional` **externalFullscreenSettleTimer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Manager/WindowManager.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L56)

One bounded follow-up for fullscreen geometry that settles after activation.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Manager/WindowManager.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L26)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L29)

Renderer logging service.

***

### presentationSuppressed

> **presentationSuppressed**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:454](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L454)

Whether an application presentation temporarily suppresses native topmost.

***

### stopObservingDisplays?

> `optional` **stopObservingDisplays?**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Manager/WindowManager.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L50)

Releases global display listeners when fullscreen monitoring stops.

#### Returns

`void`

***

### viewerWindow?

> `optional` **viewerWindow?**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Manager/WindowManager.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L35)

The viewer window value.

## Methods

### applyAlwaysOnTop()

> **applyAlwaysOnTop**(`viewer`, `enabled`, `reassertPresentation?`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:205](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L205)

Applies the always on top.

#### Parameters

##### viewer

`BrowserWindow`

##### enabled

`boolean`

##### reassertPresentation?

`boolean` = `false`

#### Returns

`void`

***

### applyAppWindowPreference()

> **applyAppWindowPreference**(`preference`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WindowManager.ts:117](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L117)

Applies explicit size/monitor changes immediately; memory-only changes keep the live size.

#### Parameters

##### preference

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

#### Returns

`Promise`\<`void`\>

***

### appWindowPlacementForSave()

> **appWindowPlacementForSave**(`preference`): [`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/) \| `undefined`

Defined in: [src/Main/Manager/WindowManager.ts:81](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L81)

Uses saved placement for a new monitor policy and live placement for size-only edits.

#### Parameters

##### preference

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

#### Returns

[`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/) \| `undefined`

***

### configureStartupWindow()

> **configureStartupWindow**(`preference`, `lastPosition`, `recorder`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:70](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L70)

Configures next-start placement without changing the live app window.

#### Parameters

##### preference

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

##### lastPosition

[`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/) \| `undefined`

##### recorder

(`position`) => `Promise`\<`void`\>

#### Returns

`void`

***

### createNativeWindow()

> **createNativeWindow**(`title`, `backgroundColor`): `BrowserWindow`

Defined in: [src/Main/Manager/WindowManager.ts:417](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L417)

Creates the native application host without deciding its content.

#### Parameters

##### title

`string`

##### backgroundColor

`string`

#### Returns

`BrowserWindow`

***

### exitAppFullScreen()

> **exitAppFullScreen**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:403](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L403)

Performs the exit app full screen operation.

#### Returns

`void`

***

### getEffectiveAppAlwaysOnTop()

> **getEffectiveAppAlwaysOnTop**(): `boolean`

Defined in: [src/Main/Manager/WindowManager.ts:392](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L392)

Returns the effective application always on top state.

#### Returns

`boolean`

***

### handleDisplayConfigurationChanged()

> `readonly` **handleDisplayConfigurationChanged**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:382](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L382)

Handles display topology changes that can change the relevant monitor.

#### Returns

`void`

***

### handleExternalFullscreenChanged()

> **handleExternalFullscreenChanged**(`fullscreen`, `reassertPresentation?`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:342](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L342)

Handles a platform external fullscreen state change.

#### Parameters

##### fullscreen

`boolean`

##### reassertPresentation?

`boolean` = `false`

#### Returns

`void`

***

### normalizeAppWindowPreference()

> **normalizeAppWindowPreference**(`preference`): [`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

Defined in: [src/Main/Manager/WindowManager.ts:103](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L103)

Validates preferences against the current OS monitor work area at save time.

#### Parameters

##### preference

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

#### Returns

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

***

### recordAppWindowPosition()

> **recordAppWindowPosition**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WindowManager.ts:148](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L148)

Records normal bounds even when the viewer is maximized or fullscreen.

#### Returns

`Promise`\<`void`\>

***

### refreshExternalFullscreenState()

> **refreshExternalFullscreenState**(`reassertPresentation?`, `deferRestoration?`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:326](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L326)

Refreshes the platform fullscreen state after an application-side change.

#### Parameters

##### reassertPresentation?

`boolean` = `false`

##### deferRestoration?

`boolean` = `false`

#### Returns

`void`

***

### releaseNativeWindow()

> **releaseNativeWindow**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:449](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L449)

Forgets the native host after its closed event.

#### Returns

`void`

***

### requireViewerWindow()

> **requireViewerWindow**(): `BrowserWindow`

Defined in: [src/Main/Manager/WindowManager.ts:409](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L409)

Performs the require viewer window operation.

#### Returns

`BrowserWindow`

***

### safelyRefreshExternalFullscreenState()

> **safelyRefreshExternalFullscreenState**(`deferRestoration?`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:314](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L314)

Contains asynchronous platform/window failures without stopping later signals.

#### Parameters

##### deferRestoration?

`boolean` = `false`

#### Returns

`void`

***

### scheduleExternalFullscreenRefresh()

> **scheduleExternalFullscreenRefresh**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:291](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L291)

Coalesces native signals without waiting for an event burst to finish.

#### Returns

`void`

***

### setAlwaysOnTop()

> **setAlwaysOnTop**(`enabled`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:179](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L179)

Sets the always on top.

#### Parameters

##### enabled

`boolean`

#### Returns

`void`

***

### setManagedWindowOpacity()

> **setManagedWindowOpacity**(`window`, `opacity`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:387](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L387)

Sets managed window opacity.

#### Parameters

##### window

`BrowserWindow`

##### opacity

`number`

#### Returns

`void`

***

### setPresentationSuppressed()

> **setPresentationSuppressed**(`value`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:457](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L457)

Applies a presentation constraint without interpreting the requesting feature.

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### startExternalFullscreenMonitoring()

> **startExternalFullscreenMonitoring**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:252](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L252)

Starts platform fullscreen monitoring while AOT is requested.

#### Returns

`void`

***

### stopExternalFullscreenMonitoring()

> **stopExternalFullscreenMonitoring**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:272](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L272)

Stops platform fullscreen monitoring when AOT is no longer requested.

#### Returns

`void`

***

### toggleAppFullScreen()

> **toggleAppFullScreen**(): `void`

Defined in: [src/Main/Manager/WindowManager.ts:397](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L397)

Toggles the app full screen.

#### Returns

`void`

***

### yieldToExternalFullscreen()

> **yieldToExternalFullscreen**(`viewer`): `void`

Defined in: [src/Main/Manager/WindowManager.ts:226](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/WindowManager.ts#L226)

Restacks behind this display's fullscreen owner, respecting a retained explicit viewer activation.

#### Parameters

##### viewer

`BrowserWindow`

#### Returns

`void`
