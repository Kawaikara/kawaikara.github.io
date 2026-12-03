---
title: "VideoControllerHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by VideoController; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Video/VideoController"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Video/VideoController/interfaces/VideoControllerHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Video/VideoController.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L34)

Capabilities used by VideoController; values are resolved from their owner at dispatch time.

## Properties

### appLocale

> `readonly` **appLocale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L42)

Reads appLocale from its owner.

### assertViewerRequestsAccepted

> `readonly` **assertViewerRequestsAccepted**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:48](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L48)

Requests assertViewerRequestsAccepted from its owner.

#### Returns

`void`

***

### connectWindowInput

> `readonly` **connectWindowInput**: (`contents`, `surface`) => () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents, surface) =&gt; () =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L58)

Requests connectWindowInput from its owner.

#### Parameters

##### contents

`WebContents`

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

#### Returns

() => `void`

***

### disposing

> `readonly` **disposing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L52)

Reads disposing from its owner.

***

### editingWebContentsIds

> `readonly` **editingWebContentsIds**: `Set`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:63](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L63)

Reads editingWebContentsIds from its owner.

***

### focusUnderlyingLogViewer

> `readonly` **focusUnderlyingLogViewer**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:73](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L73)

Requests focusUnderlyingLogViewer from its owner.

#### Returns

`void`

***

### internalVideoPictureInPicture

> `readonly` **internalVideoPictureInPicture**: [`InternalVideoPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/"><code>InternalVideoPictureInPictureState | undefined</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L36)

Reads internalVideoPictureInPicture from its owner.

***

### internalVideoVisible

> **internalVideoVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L50)

Reads internalVideoVisible from its owner.

***

### isPictureInPictureTransitionPending

> `readonly` **isPictureInPictureTransitionPending**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L40)

Reads isPictureInPictureTransitionPending from its owner.

***

### logViewer

> `readonly` **logViewer**: [`DetachableWindowSurface`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/"><code>DetachableWindowSurface</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L65)

Reads logViewer from its owner.

***

### overlayVisible

> `readonly` **overlayVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L56)

Reads overlayVisible from its owner.

***

### requireSiteView

> `readonly` **requireSiteView**: () => `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContentsView</code></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L69)

Requests requireSiteView from its owner.

#### Returns

`WebContentsView`

***

### requireViewerWindow

> `readonly` **requireViewerWindow**: () => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:46](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L46)

Requests requireViewerWindow from its owner.

#### Returns

`BrowserWindow`

***

### siteViewAttached

> **siteViewAttached**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L71)

Reads siteViewAttached from its owner.

***

### syncOverlayBounds

> `readonly` **syncOverlayBounds**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L67)

Requests syncOverlayBounds from its owner.

#### Returns

`void`

***

### systemLocale

> `readonly` **systemLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L44)

Reads systemLocale from its owner.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow | undefined</code></span>

Defined in: [src/Main/Functional/Video/VideoController.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoController.ts#L54)

Reads viewerWindow from its owner.
