---
title: "ProviderSiteHostHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by ProviderSiteHost; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Bundle/Provider/ProviderSiteHost"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderSiteHost/interfaces/ProviderSiteHostHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L67)

Capabilities used by ProviderSiteHost; values are resolved from their owner at dispatch time.

## Properties

### appLocale

> `readonly` **appLocale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:136](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L136)

Reads appLocale from its owner.

### appTheme

> `readonly` **appTheme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/"><code>AppTheme</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:140](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L140)

Reads appTheme from its owner.

***

### appTitle

> `readonly` **appTitle**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:115](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L115)

Reads appTitle from its owner.

***

### areViewerRequestsAccepted

> `readonly` **areViewerRequestsAccepted**: () => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L100)

Requests areViewerRequestsAccepted from its owner.

#### Returns

`boolean`

***

### assertViewerRequestsAccepted

> `readonly` **assertViewerRequestsAccepted**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:81](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L81)

Requests assertViewerRequestsAccepted from its owner.

#### Returns

`void`

***

### configureDevToolsWebContents

> `readonly` **configureDevToolsWebContents**: (`inspectedContents`, `windowLookupAttempt?`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(inspectedContents, windowLookupAttempt?) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:119](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L119)

Requests configureDevToolsWebContents from its owner.

#### Parameters

##### inspectedContents

`WebContents`

##### windowLookupAttempt?

`number`

#### Returns

`void`

***

### connectWindowInput

> `readonly` **connectWindowInput**: (`contents`, `surface`) => () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents, surface) =&gt; () =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:95](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L95)

Requests connectWindowInput from its owner.

#### Parameters

##### contents

`WebContents`

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

#### Returns

() => `void`

***

### currentVideoOpenRequest

> **currentVideoOpenRequest**: [`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/"><code>VideoOpenRequest | null</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:132](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L132)

Reads currentVideoOpenRequest from its owner.

***

### detachedDevToolsBounds

> **detachedDevToolsBounds**: `Rectangle` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Rectangle | undefined</code></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:130](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L130)

Reads detachedDevToolsBounds from its owner.

***

### devToolsMode

> `readonly` **devToolsMode**: [`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/"><code>DevToolsMode</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:128](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L128)

Reads devToolsMode from its owner.

***

### editingWebContentsIds

> `readonly` **editingWebContentsIds**: `Set`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:113](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L113)

Reads editingWebContentsIds from its owner.

***

### exitPictureInPictureForTransition

> `readonly` **exitPictureInPictureForTransition**: (`notify?`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(notify?) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:109](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L109)

Requests exitPictureInPictureForTransition from its owner.

#### Parameters

##### notify?

`boolean`

#### Returns

`Promise`\<`void`\>

***

### focusUnderlyingLogViewer

> `readonly` **focusUnderlyingLogViewer**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:93](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L93)

Requests focusUnderlyingLogViewer from its owner.

#### Returns

`void`

***

### getViewerSurfaceColor

> `readonly` **getViewerSurfaceColor**: () => `string`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:87](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L87)

Requests getViewerSurfaceColor from its owner.

#### Returns

`string`

***

### internalVideoVisible

> `readonly` **internalVideoVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:79](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L79)

Reads internalVideoVisible from its owner.

***

### keepSiteDevToolsOpen

> **keepSiteDevToolsOpen**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:117](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L117)

Reads keepSiteDevToolsOpen from its owner.

***

### logViewer

> `readonly` **logViewer**: [`DetachableWindowSurface`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/"><code>DetachableWindowSurface</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:91](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L91)

Reads logViewer from its owner.

***

### openActiveSiteDevTools

> `readonly` **openActiveSiteDevTools**: (`activate`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(activate) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:126](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L126)

Requests openActiveSiteDevTools from its owner.

#### Parameters

##### activate

`boolean`

#### Returns

`void`

***

### openDevToolsOnInitialSite

> **openDevToolsOnInitialSite**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:124](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L124)

Reads openDevToolsOnInitialSite from its owner.

***

### pictureInPicture

> `readonly` **pictureInPicture**: [`UnifiedPictureInPictureManager`](/api/staging/3.0.0/app/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager/"><code>UnifiedPictureInPictureManager</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:75](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L75)

Reads pictureInPicture from its owner.

***

### pictureInPictureContentOverlaySelectors

> **pictureInPictureContentOverlaySelectors**: (() => readonly `string`[]) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>(() =&gt; readonly string[]) | undefined</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L71)

Reads pictureInPictureContentOverlaySelectors from its owner.

***

### pictureInPictureGuard

> **pictureInPictureGuard**: ((`url`) => `boolean`) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>((url) =&gt; boolean) | undefined</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L69)

Reads pictureInPictureGuard from its owner.

***

### prepareForSiteActivation

> `readonly` **prepareForSiteActivation**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:85](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L85)

Requests prepareForSiteActivation from its owner.

#### Returns

`Promise`\<`void`\>

***

### presentInternalVideo

> `readonly` **presentInternalVideo**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:134](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L134)

Requests presentInternalVideo from its owner.

#### Returns

`Promise`\<`void`\>

***

### requireActiveViewerWebContents

> `readonly` **requireActiveViewerWebContents**: () => `WebContents`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContents</code></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L77)

Requests requireActiveViewerWebContents from its owner.

#### Returns

`WebContents`

***

### requireViewerWindow

> `readonly` **requireViewerWindow**: () => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:83](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L83)

Requests requireViewerWindow from its owner.

#### Returns

`BrowserWindow`

***

### revealActiveSiteView

> `readonly` **revealActiveSiteView**: (`contents`, `reason`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents, reason) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:104](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L104)

Requests revealActiveSiteView from its owner.

#### Parameters

##### contents

`WebContents`

##### reason

`string`

#### Returns

`void`

***

### syncOverlayBounds

> `readonly` **syncOverlayBounds**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:89](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L89)

Requests syncOverlayBounds from its owner.

#### Returns

`void`

***

### systemLocale

> `readonly` **systemLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:138](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L138)

Reads systemLocale from its owner.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow | undefined</code></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:102](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L102)

Reads viewerWindow from its owner.
