---
title: "ViewerControllerHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by ViewerController; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Viewer/ViewerController"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Viewer/ViewerController/interfaces/ViewerControllerHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Viewer/ViewerController.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L43)

Capabilities used by ViewerController; values are resolved from their owner at dispatch time.

## Properties

### connectWindowInput

> `readonly` **connectWindowInput**: (`contents`, `surface`) => () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents, surface) =&gt; () =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L82)

Requests connectWindowInput from its owner.

#### Parameters

##### contents

`WebContents`

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

#### Returns

() => `void`

### createNativeWindow

> `readonly` **createNativeWindow**: (`title`, `backgroundColor`) => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>(title, backgroundColor) =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L47)

Requests createNativeWindow from its owner.

#### Parameters

##### title

`string`

##### backgroundColor

`string`

#### Returns

`BrowserWindow`

***

### disposing

> **disposing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L52)

Reads disposing from its owner.

***

### editingWebContentsIds

> `readonly` **editingWebContentsIds**: `Set`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:87](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L87)

Reads editingWebContentsIds from its owner.

***

### exitPictureInPictureForTransition

> `readonly` **exitPictureInPictureForTransition**: (`notify?`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(notify?) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:101](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L101)

Requests exitPictureInPictureForTransition from its owner.

#### Parameters

##### notify?

`boolean`

#### Returns

`Promise`\<`void`\>

***

### focusInternalVideoView

> `readonly` **focusInternalVideoView**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:69](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L69)

Requests focusInternalVideoView from its owner.

#### Returns

`void`

***

### handleViewerClosed

> `readonly` **handleViewerClosed**: (`viewerWindow`, `overlaySurface`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(viewerWindow, overlaySurface) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:77](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L77)

Requests handleViewerClosed from its owner.

#### Parameters

##### viewerWindow

`BrowserWindow`

##### overlaySurface

`WebContentsView`

#### Returns

`void`

***

### internalVideoPictureInPicture

> `readonly` **internalVideoPictureInPicture**: [`InternalVideoPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/"><code>InternalVideoPictureInPictureState | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:97](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L97)

Reads internalVideoPictureInPicture from its owner.

***

### internalVideoPresentation

> **internalVideoPresentation**: [`VideoPresentationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPresentationState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPresentationState/"><code>VideoPresentationState</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:105](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L105)

Reads internalVideoPresentation from its owner.

***

### logViewer

> `readonly` **logViewer**: [`DetachableWindowSurface`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/"><code>DetachableWindowSurface</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:67](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L67)

Reads logViewer from its owner.

***

### navigateVideoDirectory

> `readonly` **navigateVideoDirectory**: (`direction`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(direction) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L71)

Requests navigateVideoDirectory from its owner.

#### Parameters

##### direction

`"back"` \| `"forward"`

#### Returns

`void`

***

### prepareViewerWindowClose

> `readonly` **prepareViewerWindowClose**: (`viewer`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(viewer) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:75](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L75)

Requests prepareViewerWindowClose from its owner.

#### Parameters

##### viewer

`BrowserWindow`

#### Returns

`Promise`\<`void`\>

***

### refreshExternalFullscreenState

> `readonly` **refreshExternalFullscreenState**: (`reassertPresentation?`, `deferRestoration?`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(reassertPresentation?, deferRestoration?) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:60](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L60)

Requests refreshExternalFullscreenState from its owner.

#### Parameters

##### reassertPresentation?

`boolean`

##### deferRestoration?

`boolean`

#### Returns

`void`

***

### requireViewerWindow

> `readonly` **requireViewerWindow**: () => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:89](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L89)

Requests requireViewerWindow from its owner.

#### Returns

`BrowserWindow`

***

### setInternalVideoSiteVisibility

> `readonly` **setInternalVideoSiteVisibility**: (`video`, `visible`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(video, visible) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:107](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L107)

Requests setInternalVideoSiteVisibility from its owner.

#### Parameters

##### video

`WebContentsView`

##### visible

`boolean`

#### Returns

`void`

***

### siteView

> `readonly` **siteView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:91](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L91)

Reads siteView from its owner.

***

### siteViewAttached

> `readonly` **siteViewAttached**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:93](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L93)

Reads siteViewAttached from its owner.

***

### siteViewSiteId

> `readonly` **siteViewSiteId**: `string` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L95)

Reads siteViewSiteId from its owner.

***

### syncSiteViewBounds

> `readonly` **syncSiteViewBounds**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L56)

Requests syncSiteViewBounds from its owner.

#### Returns

`void`

***

### syncVideoViewBounds

> `readonly` **syncVideoViewBounds**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L58)

Requests syncVideoViewBounds from its owner.

#### Returns

`void`

***

### videoView

> `readonly` **videoView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:65](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L65)

Reads videoView from its owner.

***

### viewerClosePreparation

> **viewerClosePreparation**: `Promise`\<`void`\> \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt; | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:73](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L73)

Reads viewerClosePreparation from its owner.

***

### viewerClosePrepared

> **viewerClosePrepared**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L54)

Reads viewerClosePrepared from its owner.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerController.ts#L45)

Reads viewerWindow from its owner.
