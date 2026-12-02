---
title: "VideoController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns video state and lifecycle independently of application composition."
displayPath: "Main/Functional/Video/VideoController"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Video/VideoController/classes/VideoController.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Video/VideoController.ts:77](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L77)

Owns video state and lifecycle independently of application composition.

## Constructors

### Constructor

> **new VideoController**(`host`, `logging`): `VideoController`

Defined in: [src/Main/Functional/Video/VideoController.ts:81](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L81)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`VideoControllerHost`](/api/staging/3.0.0/app/Main/Functional/Video/VideoController/interfaces/VideoControllerHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

#### Returns

`VideoController`

## Properties

### currentVideoOpenRequest

> **currentVideoOpenRequest**: [`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null` = `null`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/"><code>VideoOpenRequest | null</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:116](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L116)

The current video open request value.

### host

> `private` `readonly` **host**: [`VideoControllerHost`](/api/staging/3.0.0/app/Main/Functional/Video/VideoController/interfaces/VideoControllerHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Video/VideoController/interfaces/VideoControllerHost/"><code>VideoControllerHost</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L82)

Cross-feature capabilities.

***

### internalVideoPresentation

> **internalVideoPresentation**: [`VideoPresentationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPresentationState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPresentationState/"><code>VideoPresentationState</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:108](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L108)

The internal video presentation value.

***

### lastLocalVideoOpenRequest?

> `optional` **lastLocalVideoOpenRequest?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:122](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L122)

The last local video open request value.

#### directory

> `readonly` **directory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The directory value.

#### displayName

> `readonly` **displayName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The display name value.

#### kind

> `readonly` **kind**: `"local"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;local&quot;</code></span>

The kind value.

#### path

> `readonly` **path**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The path value.

#### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The URL value.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L79)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:83](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L83)

Renderer logging service.

***

### pendingVideoOpenRequest?

> `optional` **pendingVideoOpenRequest?**: [`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/"><code>VideoOpenRequest</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:119](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L119)

The pending video open request value.

***

### videoPlayback

> `readonly` **videoPlayback**: [`VideoPlaybackRuntime`](/api/staging/3.0.0/app/Main/Functional/Video/VideoPlaybackRuntime/classes/VideoPlaybackRuntime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Video/VideoPlaybackRuntime/classes/VideoPlaybackRuntime/"><code>VideoPlaybackRuntime</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:99](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L99)

Native playback owns decoding and recovery independently of window state.

***

### videoView?

> `optional` **videoView?**: `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView</code></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:102](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L102)

The retained internal Video renderer.

***

### videoViewLoading?

> `optional` **videoViewLoading?**: `Promise`\<`WebContentsView`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;WebContentsView&gt;</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:105](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L105)

The in-flight Video renderer load.

## Methods

### activateVideoOpenRequest()

> **activateVideoOpenRequest**(`webContentsId`, `request`): `boolean`

Defined in: [src/Main/Functional/Video/VideoController.ts:220](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L220)

Performs the activate video open request operation.

#### Parameters

##### webContentsId

`number`

##### request

###### directory

`string`

The directory value.

###### displayName

`string`

The display name value.

###### kind

`"local"`

The kind value.

###### path

`string`

The path value.

###### url

`string`

The URL value.

#### Returns

`boolean`

***

### disposeVideoPlayback()

> **disposeVideoPlayback**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:557](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L557)

Releases native playback even when detaching the retained renderer fails.

#### Returns

`Promise`\<`void`\>

***

### ensureVideoView()

> **ensureVideoView**(): `Promise`\<`WebContentsView`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:343](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L343)

Creates one persistent Video renderer without creating a native window.

#### Returns

`Promise`\<`WebContentsView`\>

***

### focusInternalVideoView()

> **focusInternalVideoView**(): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:437](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L437)

Gives keyboard focus back to the persistent internal Video child.

#### Returns

`void`

***

### getActiveVideoView()

> `private` **getActiveVideoView**(): `WebContentsView` \| `undefined`

Defined in: [src/Main/Functional/Video/VideoController.ts:420](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L420)

A renderer may publish state only while the retained Video surface is active and alive.

#### Returns

`WebContentsView` \| `undefined`

***

### getCurrentVideoOpenRequest()

> **getCurrentVideoOpenRequest**(): [`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`

Defined in: [src/Main/Functional/Video/VideoController.ts:215](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L215)

Returns the current video open request.

#### Returns

[`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`

***

### getVideoPlaybackCapabilities()

> **getVideoPlaybackCapabilities**(): [`VideoPlaybackCapabilities`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPlaybackCapabilities/)

Defined in: [src/Main/Functional/Video/VideoController.ts:210](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L210)

Returns the video playback capabilities.

#### Returns

[`VideoPlaybackCapabilities`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPlaybackCapabilities/)

***

### navigateVideoDirectory()

> **navigateVideoDirectory**(`direction`): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:315](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L315)

Routes physical browser commands to folders, never to video.html history.

#### Parameters

##### direction

`"back"` \| `"forward"`

#### Returns

`void`

***

### notifyVideoPlaybackRendererReady()

> **notifyVideoPlaybackRendererReady**(`webContentsId`): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:243](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L243)

Records that a Video playback renderer completed initialization.

#### Parameters

##### webContentsId

`number`

#### Returns

`void`

***

### prepareInternalVideoView()

> **prepareInternalVideoView**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:248](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L248)

Warms the persistent Windows Video surface before its first activation.

#### Returns

`Promise`\<`void`\>

***

### presentInternalVideo()

> **presentInternalVideo**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:465](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L465)

Presents the retained video renderer, consuming only an explicit pending request.

#### Returns

`Promise`\<`void`\>

***

### presentQueuedVideoOpenRequest()

> **presentQueuedVideoOpenRequest**(): `boolean`

Defined in: [src/Main/Functional/Video/VideoController.ts:283](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L283)

Delivers a queued request to an already active Video view.

#### Returns

`boolean`

***

### queueDroppedVideoFiles()

> **queueDroppedVideoFiles**(`value`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:131](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L131)

Performs the queue dropped video files operation.

#### Parameters

##### value

`unknown`

#### Returns

`Promise`\<`boolean`\>

***

### queueVideoOpenRequest()

> **queueVideoOpenRequest**(`request`): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:276](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L276)

Performs the queue video open request operation.

#### Parameters

##### request

[`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/)

#### Returns

`void`

***

### recoverVideoAfterFailedUpdate()

> **recoverVideoAfterFailedUpdate**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:506](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L506)

Rebuilds playback resources after a failed installer launch.

#### Returns

`Promise`\<`void`\>

***

### recoverVideoPlaybackRenderer()

> **recoverVideoPlaybackRenderer**(`webContentsId`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:238](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L238)

Performs the recover video playback renderer operation.

#### Parameters

##### webContentsId

`number`

#### Returns

`Promise`\<`boolean`\>

***

### releaseVideoForUpdate()

> **releaseVideoForUpdate**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:536](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L536)

Releases the renderer before native teardown, retaining the current open request for recovery.

#### Returns

`Promise`\<`void`\>

***

### replaceVideoPlaybackView()

> **replaceVideoPlaybackView**(`video`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:258](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L258)

Recreates the Video view with the software renderer.

#### Parameters

##### video

`WebContentsView`

#### Returns

`Promise`\<`boolean`\>

***

### requireVideoView()

> **requireVideoView**(): `WebContentsView`

Defined in: [src/Main/Functional/Video/VideoController.ts:428](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L428)

Returns the retained Video view.

#### Returns

`WebContentsView`

***

### selectLocalVideo()

> **selectLocalVideo**(): `Promise`\<[`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`\>

Defined in: [src/Main/Functional/Video/VideoController.ts:170](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L170)

Selects the local video.

#### Returns

`Promise`\<[`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`\>

***

### setInternalVideoPresentation()

> **setInternalVideoPresentation**(`webContentsId`, `value`): `boolean`

Defined in: [src/Main/Functional/Video/VideoController.ts:296](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L296)

Sets the internal video presentation.

#### Parameters

##### webContentsId

`number`

##### value

`unknown`

#### Returns

`boolean`

***

### setInternalVideoSiteVisibility()

> **setInternalVideoSiteVisibility**(`video`, `visible`): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:451](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L451)

Shows the retained Video renderer within the Viewer window.

#### Parameters

##### video

`WebContentsView`

##### visible

`boolean`

#### Returns

`void`

***

### stopVideoInitialization()

> **stopVideoInitialization**(): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:553](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L553)

Cancels renderer initialization without changing the selected content.

#### Returns

`void`

***

### syncVideoViewBounds()

> **syncVideoViewBounds**(): `void`

Defined in: [src/Main/Functional/Video/VideoController.ts:331](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Video/VideoController.ts#L331)

Sizes the retained Video renderer in its current native host.

#### Returns

`void`
