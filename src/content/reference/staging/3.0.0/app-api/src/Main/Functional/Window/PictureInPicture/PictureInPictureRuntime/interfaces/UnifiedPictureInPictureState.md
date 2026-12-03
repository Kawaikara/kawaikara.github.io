---
title: "UnifiedPictureInPictureState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the unified picture in picture state contract."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L44)

Describes the unified picture in picture state contract.

## Properties

### alignAfterResize?

> `optional` **alignAfterResize?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L50)

Deferred snap while an aspect ratio transition owns the window bounds.

### alignment?

> `optional` **alignment?**: [`PictureInPictureAlignment`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment/classes/PictureInPictureAlignment/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment/classes/PictureInPictureAlignment/"><code>PictureInPictureAlignment</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:48](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L48)

Shared drag-release alignment controller.

***

### aspectRatio?

> `optional` **aspectRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L52)

The currently applied video aspect ratio value.

***

### closing

> **closing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L54)

Whether the closing option is enabled.

***

### consoleListener

> `readonly` **consoleListener**: (`details`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(details) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:78](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L78)

Callback used to handle console listener.

#### Parameters

##### details

`Event`\<`WebContentsConsoleMessageEventParams`\>

#### Returns

`void`

***

### controlsVisibility?

> `optional` **controlsVisibility?**: [`PictureInPictureVisibilityTracker`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker/"><code>PictureInPictureVisibilityTracker</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:116](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L116)

App-level native hover subscription shared with internal Video PiP.

***

### controlsVisible

> **controlsVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L56)

Whether the controls visible option is enabled.

***

### disposeWindowEvents?

> `optional` **disposeWindowEvents?**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:46](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L46)

Releases native window and native-host input subscriptions.

#### Returns

`void`

***

### dragState?

> `optional` **dragState?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L65)

The drag state value.

#### cursorX

> `readonly` **cursorX**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The cursor x value.

#### cursorY

> `readonly` **cursorY**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The cursor y value.

#### windowX

> `readonly` **windowX**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The window x value.

#### windowY

> `readonly` **windowY**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The window y value.

***

### frame

> **frame**: `WebFrameMain`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebFrameMain</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:82](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L82)

The frame value.

***

### fullscreenReassertTimers

> `readonly` **fullscreenReassertTimers**: `Set`\<`Timeout`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;Timeout&gt;</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:103](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L103)

The fullscreen reassert timers value.

***

### hostFrames

> **hostFrames**: readonly `WebFrameMain`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>readonly WebFrameMain[]</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:86](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L86)

The host frames value.

***

### inputListener

> `readonly` **inputListener**: (`event`, `input`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(event, input) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:84](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L84)

Callback used to handle input listener.

#### Parameters

##### event

##### input

`Input`

#### Returns

`void`

***

### lastControlAction?

> `optional` **lastControlAction?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L58)

The last control action value.

#### action

> `readonly` **action**: `"restore"` \| `"playback"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;restore&quot; | &quot;playback&quot;</code></span>

The action value.

#### at

> `readonly` **at**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The at value.

***

### mediaStartedListener

> `readonly` **mediaStartedListener**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:88](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L88)

Callback used to handle media started listener.

#### Returns

`void`

***

### navigationListener

> `readonly` **navigationListener**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:90](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L90)

Callback used to handle navigation listener.

#### Returns

`void`

***

### pendingAspectRatio?

> `optional` **pendingAspectRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L76)

The aspect ratio waiting for an active drag to finish.

***

### pipWindow

> `readonly` **pipWindow**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:97](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L97)

The PiP window value.

***

### pointerInputListener

> `readonly` **pointerInputListener**: (`event`, `input`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(event, input) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:92](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L92)

Callback used to handle pointer input listener.

#### Parameters

##### event

##### input

`InputEvent`

#### Returns

`void`

***

### refreshingVideo

> **refreshingVideo**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:107](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L107)

Whether the refreshing video option is enabled.

***

### resizeAnimation?

> `optional` **resizeAnimation?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:109](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L109)

The active smooth resize animation value.

#### targetAspectRatio

> `readonly` **targetAspectRatio**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The aspect ratio reached at the end of the animation.

#### timer?

> `optional` **timer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

The scheduled animation timer value.

***

### siteView

> `readonly` **siteView**: `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:99](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L99)

The site view value.

***

### videoRefreshTimers

> `readonly` **videoRefreshTimers**: `Set`\<`Timeout`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;Timeout&gt;</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:105](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L105)

The video refresh timers value.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:101](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L101)

The viewer window value.
