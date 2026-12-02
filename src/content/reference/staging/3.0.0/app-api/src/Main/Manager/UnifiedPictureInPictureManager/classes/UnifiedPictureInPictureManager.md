---
title: "UnifiedPictureInPictureManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates unified picture in picture behavior."
displayPath: "Main/Manager/UnifiedPictureInPictureManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:91](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L91)

Coordinates unified picture in picture behavior.

## Constructors

### Constructor

> **new UnifiedPictureInPictureManager**(`getViewerWindow`, `getSiteView`, `getContentOverlaySelectors`, `logging`, `onStateChanged`, `onExited`, `onLastPlacementChanged?`, `getLocale?`): `UnifiedPictureInPictureManager`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:114](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L114)

Creates an instance of UnifiedPictureInPictureManager.

#### Parameters

##### getViewerWindow

() => `BrowserWindow`

Callback used to handle get viewer window.

##### getSiteView

() => `WebContentsView`

Callback used to handle get site view.

##### getContentOverlaySelectors

() => readonly `string`[]

Callback used to handle get content overlay selectors.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

The logging value.

##### onStateChanged

(`result`) => `void`

Callback used to handle on state changed.

##### onExited

() => `void`

Callback used to handle on exited.

##### onLastPlacementChanged?

(`placement`) => `void` \| `Promise`\<`void`\>

Callback used to handle on last placement changed.

##### getLocale?

() => [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

Reads app language when creating native and page-world PiP controls.

#### Returns

`UnifiedPictureInPictureManager`

## Properties

### enterPromise?

> `private` `optional` **enterPromise?**: `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/"><code>Promise&lt;PictureInPictureResult&gt;</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:93](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L93)

The enter promise value.

### exitPromise?

> `private` `optional` **exitPromise?**: `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/"><code>Promise&lt;PictureInPictureResult&gt;</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L95)

The exit promise value.

***

### getContentOverlaySelectors

> `private` `readonly` **getContentOverlaySelectors**: () => readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; readonly string[]</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L120)

Callback used to handle get content overlay selectors.

#### Returns

readonly `string`[]

***

### getLocale

> `private` `readonly` **getLocale**: () => [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>() =&gt; AppLocale</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:134](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L134)

Reads app language when creating native and page-world PiP controls.

#### Returns

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

***

### getSiteView

> `private` `readonly` **getSiteView**: () => `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContentsView</code></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:118](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L118)

Callback used to handle get site view.

#### Returns

`WebContentsView`

***

### getViewerWindow

> `private` `readonly` **getViewerWindow**: () => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:116](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L116)

Callback used to handle get viewer window.

#### Returns

`BrowserWindow`

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:109](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L109)

The registered picture-in-picture manager logger value.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:122](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L122)

The logging value.

***

### onExited

> `private` `readonly` **onExited**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:128](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L128)

Callback used to handle on exited.

#### Returns

`void`

***

### onLastPlacementChanged?

> `private` `readonly` `optional` **onLastPlacementChanged?**: (`placement`) => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(placement) =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:130](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L130)

Callback used to handle on last placement changed.

#### Parameters

##### placement

[`PictureInPictureLastPlacement`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureLastPlacement/)

#### Returns

`void` \| `Promise`\<`void`\>

***

### onStateChanged

> `private` `readonly` **onStateChanged**: (`result`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(result) =&gt; void</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:124](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L124)

Callback used to handle on state changed.

#### Parameters

##### result

[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)

#### Returns

`void`

***

### placementPreference

> `private` **placementPreference**: [`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/) = `DEFAULT_PICTURE_IN_PICTURE_PLACEMENT`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/"><code>PictureInPicturePlacementPreference</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:101](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L101)

The placement preference value.

***

### placementWrite

> `private` **placementWrite**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:103](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L103)

The placement write value.

***

### portraitSizePreference

> `private` **portraitSizePreference**: [`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/) = `DEFAULT_PICTURE_IN_PICTURE_PORTRAIT_SIZE`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/"><code>PictureInPictureSizePreference</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:105](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L105)

The portrait size preference value.

***

### sizePreference

> `private` **sizePreference**: [`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/) = `DEFAULT_PICTURE_IN_PICTURE_SIZE`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/"><code>PictureInPictureSizePreference</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:107](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L107)

The size preference value.

***

### spaceActionResolver?

> `optional` **spaceActionResolver?**: (`url`) => (() => `Promise`\<`boolean`\>) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(url) =&gt; (() =&gt; Promise&lt;boolean&gt;) | undefined</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:144](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L144)

Shared Provider playback command used by Space and the PiP play button.

#### Parameters

##### url

`string`

#### Returns

(() => `Promise`\<`boolean`\>) \| `undefined`

***

### state?

> `private` `optional` **state?**: [`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/"><code>UnifiedPictureInPictureState</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:99](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L99)

The state value.

***

### subtitles

> `private` `readonly` **subtitles**: [`PictureInPictureSubtitleRuntime`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/classes/PictureInPictureSubtitleRuntime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/classes/PictureInPictureSubtitleRuntime/"><code>PictureInPictureSubtitleRuntime</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:111](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L111)

Frame-scoped subtitle lifecycle, isolated from native window errors.

***

### videoRefresh?

> `private` `optional` **videoRefresh?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:97](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L97)

Finish in-flight frame rebinding before restoring the viewer on exit.

## Methods

### activateControl()

> `private` **activateControl**(`state`, `action`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:600](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L600)

Performs the activate control operation.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

##### action

`"restore"` \| `"playback"`

#### Returns

`void`

***

### animateAspectRatio()

> `private` **animateAspectRatio**(`state`, `aspectRatio`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:882](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L882)

Smoothly resizes the PiP while retaining its nearest screen edges.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

##### aspectRatio

`number`

#### Returns

`void`

***

### attachWindowEvents()

> `private` **attachWindowEvents**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:548](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L548)

Binds native events to the current session's semantic operations.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### clearFullscreenReassertions()

> `private` **clearFullscreenReassertions**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:694](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L694)

Clears the fullscreen reassertions.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### clearResizeAnimation()

> `private` **clearResizeAnimation**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:960](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L960)

Stops the current smooth PiP resize without moving it again.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### clearVideoRefreshes()

> `private` **clearVideoRefreshes**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:842](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L842)

Clears the video refreshes.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### createEnterPageScript()

> `private` **createEnterPageScript**(): `string`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1138](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1138)

Selects runtime values; the injected DOM implementation stays in Inject/.

#### Returns

`string`

***

### createPipWindow()

> `private` **createPipWindow**(`bounds`, `aspectRatio?`): `BrowserWindow`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:535](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L535)

Creates the native host using the current locale and diagnostics.

#### Parameters

##### bounds

`Rectangle`

##### aspectRatio?

`number`

#### Returns

`BrowserWindow`

***

### enter()

> `private` **enter**(`beforeEnter?`): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:246](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L246)

Performs the enter operation.

#### Parameters

##### beforeEnter?

() => `boolean`

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### enterHostFrames()

> `private` **enterHostFrames**(`videoFrame`): `Promise`\<readonly `WebFrameMain`[]\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1151](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1151)

Performs the enter host frames operation.

#### Parameters

##### videoFrame

`WebFrameMain`

#### Returns

`Promise`\<readonly `WebFrameMain`[]\>

***

### exit()

> `private` **exit**(): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:462](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L462)

Performs the exit operation.

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### exitAllModes()

> **exitAllModes**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:196](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L196)

Performs the exit all modes operation.

#### Returns

`Promise`\<`void`\>

***

### findVideoCandidate()

> `private` **findVideoCandidate**(`siteView`): `Promise`\<[`PictureInPictureVideoCandidate`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/PictureInPictureVideoCandidate/) \| `undefined`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1025](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1025)

Finds the video candidate.

#### Parameters

##### siteView

`WebContentsView`

#### Returns

`Promise`\<[`PictureInPictureVideoCandidate`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/PictureInPictureVideoCandidate/) \| `undefined`\>

***

### finishPageTransition()

> `private` **finishPageTransition**(`frame`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:830](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L830)

Finishes page layout stabilization after native view transfer.

#### Parameters

##### frame

`WebFrameMain`

#### Returns

`Promise`\<`void`\>

***

### handlePointerInput()

> `private` **handlePointerInput**(`state`, `input`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:585](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L585)

Connects pointer gestures to the current PiP lifecycle.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

##### input

`InputEvent`

#### Returns

`void`

***

### handleViewerClosed()

> **handleViewerClosed**(): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:203](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L203)

Handles the viewer closed.

#### Returns

`void`

***

### inspectVideoFrames()

> `private` **inspectVideoFrames**(`siteView`): `Promise`\<[`PictureInPictureVideoCandidate`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/PictureInPictureVideoCandidate/) \| `undefined`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1044](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1044)

Performs the inspect video frames operation.

#### Parameters

##### siteView

`WebContentsView`

#### Returns

`Promise`\<[`PictureInPictureVideoCandidate`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/PictureInPictureVideoCandidate/) \| `undefined`\>

***

### isActive()

> **isActive**(): `boolean`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:175](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L175)

Determines whether the active condition applies.

#### Returns

`boolean`

***

### performExit()

> `private` **performExit**(): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:475](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L475)

Performs the perform exit operation.

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### refreshActiveVideo()

> `private` **refreshActiveVideo**(`state`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:728](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L728)

Performs the refresh active video operation.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`Promise`\<`void`\>

***

### rememberCurrentPlacement()

> `private` **rememberCurrentPlacement**(`pipWindow`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1107](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1107)

Performs the remember current placement operation.

#### Parameters

##### pipWindow

`BrowserWindow`

#### Returns

`Promise`\<`void`\>

***

### resolveInitialBounds()

> `private` **resolveInitialBounds**(`viewerWindow`, `aspectRatio?`): `Rectangle`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1077](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1077)

Resolves the initial bounds.

#### Parameters

##### viewerWindow

`BrowserWindow`

##### aspectRatio?

`number`

#### Returns

`Rectangle`

***

### restoreApplicationPresentationAfterPictureInPicture()

> `private` **restoreApplicationPresentationAfterPictureInPicture**(`pipWindow?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:970](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L970)

Restores application presentation after leaving PiP.

#### Parameters

##### pipWindow?

`BrowserWindow`

#### Returns

`Promise`\<`void`\>

***

### restoreHostFrames()

> `private` **restoreHostFrames**(`frames`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1185](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1185)

Restores the host frames.

#### Parameters

##### frames

readonly `WebFrameMain`[]

#### Returns

`Promise`\<`void`\>

***

### restoreInjectedVideo()

> `private` **restoreInjectedVideo**(`frame`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1125](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1125)

Restores the injected video.

#### Parameters

##### frame

`WebFrameMain`

#### Returns

`Promise`\<`void`\>

***

### restoreSiteView()

> `private` **restoreSiteView**(`viewerWindow`, `siteView`, `sourceWindow?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:1009](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L1009)

Restores the site view.

#### Parameters

##### viewerWindow

`BrowserWindow`

##### siteView

`WebContentsView`

##### sourceWindow?

`BrowserWindow`

#### Returns

`Promise`\<`void`\>

***

### scheduleFullscreenReassertion()

> `private` **scheduleFullscreenReassertion**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:672](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L672)

Schedules the fullscreen reassertion.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### scheduleVideoRefresh()

> `private` **scheduleVideoRefresh**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:702](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L702)

Schedules the video refresh.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### setControlsVisible()

> `private` **setControlsVisible**(`state`, `visible`, `force?`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:984](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L984)

Sets the controls visible.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

##### visible

`boolean`

##### force?

`boolean` = `false`

#### Returns

`void`

***

### setPortraitWindowSize()

> **setPortraitWindowSize**(`preference`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:164](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L164)

Sets the portrait window size.

#### Parameters

##### preference

[`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)

#### Returns

`void`

***

### setSubtitleControllerFactory()

> **setSubtitleControllerFactory**(`factory`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:147](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L147)

Connect the Provider method without expanding decorator metadata.

#### Parameters

##### factory

[`PictureInPictureSubtitleFactory`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/type-aliases/PictureInPictureSubtitleFactory/) \| `undefined`

#### Returns

`void`

***

### setSubtitleScale()

> **setSubtitleScale**(`scale`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:154](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L154)

Apply common subtitle settings to the current player and future PiP entries.

#### Parameters

##### scale

`number`

#### Returns

`Promise`\<`void`\>

***

### setWindowPlacement()

> **setWindowPlacement**(`preference`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:169](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L169)

Sets the window placement.

#### Parameters

##### preference

[`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/)

#### Returns

`void`

***

### setWindowSize()

> **setWindowSize**(`preference`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:159](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L159)

Sets the window size.

#### Parameters

##### preference

[`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)

#### Returns

`void`

***

### startHoverTracking()

> `private` **startHoverTracking**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:655](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L655)

Starts the hover tracking.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### stopHoverTracking()

> `private` **stopHoverTracking**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:666](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L666)

Stops the hover tracking.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### syncSiteViewBounds()

> `private` **syncSiteViewBounds**(`state`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:573](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L573)

Performs the sync site view bounds operation.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

#### Returns

`void`

***

### toggle()

> **toggle**(`beforeEnter?`): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:180](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L180)

Toggles the operation.

#### Parameters

##### beforeEnter?

() => `boolean`

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### updateAspectRatio()

> `private` **updateAspectRatio**(`state`, `aspectRatio`): `void`

Defined in: [src/Main/Manager/UnifiedPictureInPictureManager.ts:848](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UnifiedPictureInPictureManager.ts#L848)

Applies a meaningful video aspect-ratio change to the active PiP.

#### Parameters

##### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

##### aspectRatio

`number`

#### Returns

`void`
