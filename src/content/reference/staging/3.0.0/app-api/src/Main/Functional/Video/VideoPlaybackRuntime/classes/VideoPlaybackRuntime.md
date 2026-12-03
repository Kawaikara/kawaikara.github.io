---
title: "VideoPlaybackRuntime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns native playback attachment and renderer recovery, not window presentation."
displayPath: "Main/Functional/Video/VideoPlaybackRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Video/VideoPlaybackRuntime/classes/VideoPlaybackRuntime.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L24)

Owns native playback attachment and renderer recovery, not window presentation.

## Constructors

### Constructor

> **new VideoPlaybackRuntime**(`host`, `logger`): `VideoPlaybackRuntime`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L49)

Connects playback to the host's current view and replacement operation.

#### Parameters

##### host

[`VideoPlaybackHost`](/api/staging/3.0.0/app/Main/Functional/Video/VideoPlaybackRuntime/interfaces/VideoPlaybackHost/)

Host state is read at the time of each operation.

##### logger

`Pick`\<[`SiteLogger`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLogger/), `"warn"` \| `"error"`\>

Reports native initialization and recovery failures.

#### Returns

`VideoPlaybackRuntime`

## Properties

### disposed

> `private` **disposed**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L38)

Suppresses late renderer load callbacks after application shutdown.

### host

> `private` `readonly` **host**: [`VideoPlaybackHost`](/api/staging/3.0.0/app/Main/Functional/Video/VideoPlaybackRuntime/interfaces/VideoPlaybackHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Video/VideoPlaybackRuntime/interfaces/VideoPlaybackHost/"><code>VideoPlaybackHost</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:51](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L51)

Host state is read at the time of each operation.

***

### logger

> `private` `readonly` **logger**: `Pick`\<[`SiteLogger`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLogger/), `"warn"` \| `"error"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLogger/"><code>Pick&lt;SiteLogger, &quot;warn&quot; | &quot;error&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:53](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L53)

Reports native initialization and recovery failures.

***

### mpv

> `private` `readonly` **mpv**: `MpvMain`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>MpvMain</code></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L26)

Native service is scoped to the application window lifecycle.

***

### mpvVideoHosts

> `private` `readonly` **mpvVideoHosts**: `WeakMap`\<`WebContentsView`, `BrowserWindow`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap"><code>WeakMap&lt;WebContentsView, BrowserWindow&gt;</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L31)

Native service adapters keyed by retained Video surfaces.

***

### readyVideoRendererWebContentsId?

> `private` `optional` **readyVideoRendererWebContentsId?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:46](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L46)

Identifies the renderer which completed initialization.

***

### videoRendererInitializationTimer?

> `private` `optional` **videoRendererInitializationTimer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L42)

Initialization watchdog for the current surface.

***

### videoRendererInitializationWebContentsId?

> `private` `optional` **videoRendererInitializationWebContentsId?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L44)

Identifies the renderer protected by the watchdog.

***

### videoRendererRecovery?

> `private` `optional` **videoRendererRecovery?**: `Promise`\<`boolean`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;boolean&gt;</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L40)

Coalesces simultaneous timeout and renderer recovery requests.

***

### videoSoftwareRenderer

> `private` **videoSoftwareRenderer**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L36)

Sticky fallback after the shared-texture renderer fails.

## Accessors

### rendererPreferences

#### Get Signature

> **get** **rendererPreferences**(): `object`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:57](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L57)

Chromium preferences required by the selected playback renderer.

##### Returns

###### disableBlinkFeatures?

> `optional` **disableBlinkFeatures?**: `string`

WebGPU is disabled only after native renderer initialization fails.

## Methods

### attach()

> **attach**(`video`): `void`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:143](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L143)

Connects the Video view to the unmodified libmpv service.

#### Parameters

##### video

`WebContentsView`

#### Returns

`void`

***

### clearWatchdog()

> **clearWatchdog**(`webContentsId?`): `void`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:197](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L197)

Clears the Main-process Video renderer initialization watchdog.

#### Parameters

##### webContentsId?

`number`

#### Returns

`void`

***

### detach()

> **detach**(`video`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:151](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L151)

Releases a Video renderer from the libmpv service.

#### Parameters

##### video

`WebContentsView`

#### Returns

`Promise`\<`void`\>

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L77)

Clears asynchronous initialization work before releasing the native service.

#### Returns

`Promise`\<`void`\>

***

### forget()

> **forget**(`webContentsId`): `void`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:70](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L70)

Forgets only the destroyed renderer, leaving a replacement's watchdog intact.

#### Parameters

##### webContentsId

`number`

#### Returns

`void`

***

### getCapabilities()

> **getCapabilities**(): [`VideoPlaybackCapabilities`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPlaybackCapabilities/)

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:84](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L84)

Returns the video playback capabilities.

#### Returns

[`VideoPlaybackCapabilities`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPlaybackCapabilities/)

***

### markReady()

> **markReady**(`webContentsId`): `void`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:129](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L129)

Records that a Video playback renderer completed initialization.

#### Parameters

##### webContentsId

`number`

#### Returns

`void`

***

### recover()

> **recover**(`webContentsId`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L100)

Performs the recover video playback renderer operation.

#### Parameters

##### webContentsId

`number`

#### Returns

`Promise`\<`boolean`\>

***

### watch()

> **watch**(`video`): `void`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:162](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L162)

Starts a Main-process watchdog for a potentially frozen WebGPU renderer.

#### Parameters

##### video

`WebContentsView`

#### Returns

`void`
