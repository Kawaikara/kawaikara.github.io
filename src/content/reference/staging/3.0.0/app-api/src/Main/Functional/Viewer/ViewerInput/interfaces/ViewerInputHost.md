---
title: "ViewerInputHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by ViewerInput; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Viewer/ViewerInput"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Viewer/ViewerInput/interfaces/ViewerInputHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L11)

Capabilities used by ViewerInput; values are resolved from their owner at dispatch time.

## Properties

### areViewerRequestsAccepted

> `readonly` **areViewerRequestsAccepted**: () => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L21)

Requests areViewerRequestsAccepted from its owner.

#### Returns

`boolean`

### closeMenuOnEscape

> `readonly` **closeMenuOnEscape**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:27](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L27)

Reads closeMenuOnEscape from its owner.

***

### internalVideoPictureInPicture

> `readonly` **internalVideoPictureInPicture**: [`InternalVideoPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/"><code>InternalVideoPictureInPictureState | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L31)

Reads internalVideoPictureInPicture from its owner.

***

### internalVideoVisible

> `readonly` **internalVideoVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:29](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L29)

Reads internalVideoVisible from its owner.

***

### overlaySurface

> `readonly` **overlaySurface**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L17)

Reads overlaySurface from its owner.

***

### overlayView

> `readonly` **overlayView**: [`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/"><code>OverlayView</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:25](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L25)

Reads overlayView from its owner.

***

### overlayVisible

> `readonly` **overlayVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L23)

Reads overlayVisible from its owner.

***

### siteView

> `readonly` **siteView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L13)

Reads siteView from its owner.

***

### toggleOverlay

> `readonly` **toggleOverlay**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L19)

Requests toggleOverlay from its owner.

#### Returns

`void`

***

### videoView

> `readonly` **videoView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerInput.ts#L15)

Reads videoView from its owner.
