---
title: "ViewerLifecycleHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by ViewerLifecycle; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Viewer/ViewerLifecycle"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Viewer/ViewerLifecycle/interfaces/ViewerLifecycleHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L15)

Capabilities used by ViewerLifecycle; values are resolved from their owner at dispatch time.

## Properties

### cancelExternalLogin

> `readonly` **cancelExternalLogin**: (`waitForCleanup?`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(waitForCleanup?) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L29)

Requests cancelExternalLogin from its owner.

#### Parameters

##### waitForCleanup?

`boolean`

#### Returns

`Promise`\<`void`\>

### clearInternalVideoPictureInPicturePointerMonitor

> `readonly` **clearInternalVideoPictureInPicturePointerMonitor**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:79](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L79)

Requests clearInternalVideoPictureInPicturePointerMonitor from its owner.

#### Returns

`void`

***

### clearInternalVideoPictureInPictureReassertions

> `readonly` **clearInternalVideoPictureInPictureReassertions**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L77)

Requests clearInternalVideoPictureInPictureReassertions from its owner.

#### Returns

`void`

***

### clearOverlayRevealTimer

> `readonly` **clearOverlayRevealTimer**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:81](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L81)

Requests clearOverlayRevealTimer from its owner.

#### Returns

`void`

***

### closeSitePopups

> `readonly` **closeSitePopups**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L31)

Requests closeSitePopups from its owner.

#### Returns

`void`

***

### destroySiteView

> `readonly` **destroySiteView**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L59)

Requests destroySiteView from its owner.

#### Returns

`void`

***

### disposeVideoPlayback

> `readonly` **disposeVideoPlayback**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:61](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L61)

Requests disposeVideoPlayback from its owner.

#### Returns

`Promise`\<`void`\>

***

### editingWebContentsIds

> `readonly` **editingWebContentsIds**: `Set`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:83](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L83)

Reads editingWebContentsIds from its owner.

***

### exitPictureInPictureForTransition

> `readonly` **exitPictureInPictureForTransition**: (`notify?`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(notify?) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L25)

Requests exitPictureInPictureForTransition from its owner.

#### Parameters

##### notify?

`boolean`

#### Returns

`Promise`\<`void`\>

***

### internalVideoPictureInPicture

> `readonly` **internalVideoPictureInPicture**: [`InternalVideoPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/"><code>InternalVideoPictureInPictureState | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:73](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L73)

Reads internalVideoPictureInPicture from its owner.

***

### logViewer

> `readonly` **logViewer**: [`DetachableWindowSurface`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/"><code>DetachableWindowSurface</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L19)

Reads logViewer from its owner.

***

### navigationGuard

> **navigationGuard**: ((`url`) => `boolean`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>((url) =&gt; boolean) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:37](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L37)

Reads navigationGuard from its owner.

***

### newWindowPolicyResolver

> **newWindowPolicyResolver**: ((`url`) => [`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/"><code>((url) =&gt; NewWindowPolicy) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:33](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L33)

Reads newWindowPolicyResolver from its owner.

***

### overlaySurface

> **overlaySurface**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:87](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L87)

Reads overlaySurface from its owner.

***

### overlayVisible

> **overlayVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:89](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L89)

Reads overlayVisible from its owner.

***

### pictureInPicture

> `readonly` **pictureInPicture**: [`UnifiedPictureInPictureManager`](/api/staging/3.0.0/app/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager/"><code>UnifiedPictureInPictureManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L45)

Reads pictureInPicture from its owner.

***

### pictureInPictureContentOverlaySelectors

> **pictureInPictureContentOverlaySelectors**: (() => readonly `string`[]) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>(() =&gt; readonly string[]) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L41)

Reads pictureInPictureContentOverlaySelectors from its owner.

***

### pictureInPictureGuard

> **pictureInPictureGuard**: ((`url`) => `boolean`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>((url) =&gt; boolean) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:39](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L39)

Reads pictureInPictureGuard from its owner.

***

### pictureInPictureStateHandler

> **pictureInPictureStateHandler**: ((`active`) => `void`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>((active) =&gt; void) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:47](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L47)

Reads pictureInPictureStateHandler from its owner.

***

### recordAppWindowPosition

> `readonly` **recordAppWindowPosition**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L17)

Requests recordAppWindowPosition from its owner.

#### Returns

`Promise`\<`void`\>

***

### recoverVideoAfterFailedUpdate

> `readonly` **recoverVideoAfterFailedUpdate**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L71)

Requests recoverVideoAfterFailedUpdate from its owner.

#### Returns

`Promise`\<`void`\>

***

### releaseNativeWindow

> `readonly` **releaseNativeWindow**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:85](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L85)

Requests releaseNativeWindow from its owner.

#### Returns

`void`

***

### releaseVideoForUpdate

> `readonly` **releaseVideoForUpdate**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L69)

Requests releaseVideoForUpdate from its owner.

#### Returns

`Promise`\<`void`\>

***

### requestHeadersTransformer

> **requestHeadersTransformer**: ((`details`) => [`SiteRequestHeaders`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/"><code>((details) =&gt; SiteRequestHeaders | undefined) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:53](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L53)

Reads requestHeadersTransformer from its owner.

***

### requestTransformer

> **requestTransformer**: ((`details`) => [`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/"><code>((details) =&gt; SiteRequestRedirect | undefined) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L49)

Reads requestTransformer from its owner.

***

### shortcutHandler

> **shortcutHandler**: ((`input`, `editing`) => `boolean`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>((input, editing) =&gt; boolean) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:57](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L57)

Reads shortcutHandler from its owner.

***

### siteActionHandler

> **siteActionHandler**: ((`action`) => `Promise`\<`boolean`\>) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>((action) =&gt; Promise&lt;boolean&gt;) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L35)

Reads siteActionHandler from its owner.

***

### siteView

> `readonly` **siteView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L65)

Reads siteView from its owner.

***

### stopExternalFullscreenMonitoring

> `readonly` **stopExternalFullscreenMonitoring**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L21)

Requests stopExternalFullscreenMonitoring from its owner.

#### Returns

`void`

***

### stopVideoInitialization

> `readonly` **stopVideoInitialization**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L23)

Requests stopVideoInitialization from its owner.

#### Returns

`void`

***

### videoView

> **videoView**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L67)

Reads videoView from its owner.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:63](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerLifecycle.ts#L63)

Reads viewerWindow from its owner.
