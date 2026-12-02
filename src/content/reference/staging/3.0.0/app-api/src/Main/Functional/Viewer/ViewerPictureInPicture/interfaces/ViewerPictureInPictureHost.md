---
title: "ViewerPictureInPictureHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by ViewerPictureInPicture; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Viewer/ViewerPictureInPicture"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Viewer/ViewerPictureInPicture/interfaces/ViewerPictureInPictureHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L48)

Capabilities used by ViewerPictureInPicture; values are resolved from their owner at dispatch time.

## Properties

### appLocale

> `readonly` **appLocale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:64](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L64)

Reads appLocale from its owner.

### assertViewerRequestsAccepted

> `readonly` **assertViewerRequestsAccepted**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L68)

Requests assertViewerRequestsAccepted from its owner.

#### Returns

`void`

***

### disposing

> `readonly` **disposing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L58)

Reads disposing from its owner.

***

### focusViewer

> `readonly` **focusViewer**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:60](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L60)

Requests focusViewer from its owner.

#### Returns

`void`

***

### internalVideoPresentation

> `readonly` **internalVideoPresentation**: [`VideoPresentationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPresentationState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoPresentationState/"><code>VideoPresentationState</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:76](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L76)

Reads internalVideoPresentation from its owner.

***

### internalVideoVisible

> `readonly` **internalVideoVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:70](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L70)

Reads internalVideoVisible from its owner.

***

### overlaySurface

> `readonly` **overlaySurface**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L54)

Reads overlaySurface from its owner.

***

### prepareOverlayForPictureInPicture

> `readonly` **prepareOverlayForPictureInPicture**: () => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:74](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L74)

Requests prepareOverlayForPictureInPicture from its owner.

#### Returns

`boolean`

***

### requireSiteView

> `readonly` **requireSiteView**: () => `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContentsView</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L52)

Requests requireSiteView from its owner.

#### Returns

`WebContentsView`

***

### requireSiteWebContents

> `readonly` **requireSiteWebContents**: () => `WebContents`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContents</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:72](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L72)

Requests requireSiteWebContents from its owner.

#### Returns

`WebContents`

***

### requireVideoView

> `readonly` **requireVideoView**: () => `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContentsView</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:78](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L78)

Requests requireVideoView from its owner.

#### Returns

`WebContentsView`

***

### requireViewerWindow

> `readonly` **requireViewerWindow**: () => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L50)

Requests requireViewerWindow from its owner.

#### Returns

`BrowserWindow`

***

### restoreOverlayAfterPictureInPicture

> `readonly` **restoreOverlayAfterPictureInPicture**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:62](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L62)

Requests restoreOverlayAfterPictureInPicture from its owner.

#### Returns

`void`

***

### setPresentationSuppressed

> `readonly` **setPresentationSuppressed**: (`value`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(value) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:66](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L66)

Requests setPresentationSuppressed from its owner.

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### syncOverlayBounds

> `readonly` **syncOverlayBounds**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:86](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L86)

Requests syncOverlayBounds from its owner.

#### Returns

`void`

***

### syncVideoViewBounds

> `readonly` **syncVideoViewBounds**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L82)

Requests syncVideoViewBounds from its owner.

#### Returns

`void`

***

### systemLocale

> `readonly` **systemLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:80](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L80)

Reads systemLocale from its owner.

***

### videoView

> `readonly` **videoView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L84)

Reads videoView from its owner.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L56)

Reads viewerWindow from its owner.
