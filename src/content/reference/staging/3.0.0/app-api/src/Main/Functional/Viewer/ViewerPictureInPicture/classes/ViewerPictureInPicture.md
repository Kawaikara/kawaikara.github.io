---
title: "ViewerPictureInPicture"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns pip state and lifecycle independently of application composition."
displayPath: "Main/Functional/Viewer/ViewerPictureInPicture"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Viewer/ViewerPictureInPicture/classes/ViewerPictureInPicture.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:90](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L90)

Owns pip state and lifecycle independently of application composition.

## Constructors

### Constructor

> **new ViewerPictureInPicture**(`host`, `logging`, `createPictureInPicture`): `ViewerPictureInPicture`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:94](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L94)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`ViewerPictureInPictureHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerPictureInPicture/interfaces/ViewerPictureInPictureHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

##### createPictureInPicture

[`PictureInPictureManagerFactory`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/type-aliases/PictureInPictureManagerFactory/)

#### Returns

`ViewerPictureInPicture`

## Properties

### host

> `private` `readonly` **host**: [`ViewerPictureInPictureHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerPictureInPicture/interfaces/ViewerPictureInPictureHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerPictureInPicture/interfaces/ViewerPictureInPictureHost/"><code>ViewerPictureInPictureHost</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L95)

Cross-feature capabilities.

### internalVideoPictureInPicture?

> `optional` **internalVideoPictureInPicture?**: [`InternalVideoPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState/"><code>InternalVideoPictureInPictureState</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:143](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L143)

The internal video picture in picture value.

***

### internalVideoPictureInPictureReassertTimers

> `readonly` **internalVideoPictureInPictureReassertTimers**: `Set`\<`Timeout`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;Timeout&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:172](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L172)

The internal video picture in picture reassert timers value.

***

### internalVideoPictureInPictureVisibility?

> `optional` **internalVideoPictureInPictureVisibility?**: [`PictureInPictureVisibilityTracker`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker/"><code>PictureInPictureVisibilityTracker</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:177](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L177)

Shared app-level native visibility policy for the internal Video PiP.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:92](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L92)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:96](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L96)

Renderer logging service.

***

### pendingPresentationTransitions

> `private` **pendingPresentationTransitions**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:597](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L597)

Number of queued/in-flight transfers which prohibit decoder replacement.

***

### pictureInPicture

> `readonly` **pictureInPicture**: [`UnifiedPictureInPictureManager`](/api/staging/3.0.0/app/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UnifiedPictureInPictureManager/classes/UnifiedPictureInPictureManager/"><code>UnifiedPictureInPictureManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:140](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L140)

The picture in picture value.

***

### pictureInPictureContentOverlaySelectors?

> `optional` **pictureInPictureContentOverlaySelectors?**: () => readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; readonly string[]</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:158](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L158)

Callback used to handle picture in picture content overlay selectors.

#### Returns

readonly `string`[]

***

### pictureInPictureGuard?

> `optional` **pictureInPictureGuard?**: (`url`) => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>(url) =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:155](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L155)

Callback used to handle picture in picture guard.

#### Parameters

##### url

`string`

#### Returns

`boolean`

***

### pictureInPicturePlacement

> **pictureInPicturePlacement**: [`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/) = `DEFAULT_PICTURE_IN_PICTURE_PLACEMENT`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/"><code>PictureInPicturePlacementPreference</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:146](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L146)

The picture in picture placement value.

***

### pictureInPicturePlacementRecorder?

> `optional` **pictureInPicturePlacementRecorder?**: (`placement`) => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(placement) =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:164](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L164)

Callback used to handle picture in picture placement recorder.

#### Parameters

##### placement

[`PictureInPictureLastPlacement`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureLastPlacement/)

#### Returns

`void` \| `Promise`\<`void`\>

***

### pictureInPicturePortraitSize

> **pictureInPicturePortraitSize**: [`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/) = `DEFAULT_PICTURE_IN_PICTURE_PORTRAIT_SIZE`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/"><code>PictureInPictureSizePreference</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:149](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L149)

The picture in picture portrait size value.

***

### pictureInPictureSize

> **pictureInPictureSize**: [`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/) = `DEFAULT_PICTURE_IN_PICTURE_SIZE`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/"><code>PictureInPictureSizePreference</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:152](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L152)

The picture in picture size value.

***

### pictureInPictureStateHandler?

> `optional` **pictureInPictureStateHandler?**: (`active`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(active) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:161](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L161)

Callback used to handle picture in picture state handler.

#### Parameters

##### active

`boolean`

#### Returns

`void`

***

### presentationTransition

> `private` **presentationTransition**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:595](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L595)

Last native presentation transition; failures do not poison later requests.

***

### restoringPictureInPicture

> **restoringPictureInPicture**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:169](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L169)

The restoring picture in picture value.

## Accessors

### isPictureInPictureTransitionPending

#### Get Signature

> **get** **isPictureInPictureTransitionPending**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:599](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L599)

Whether a native transfer is queued or in progress.

##### Returns

`boolean`

## Methods

### canEnterPictureInPicture()

> **canEnterPictureInPicture**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:287](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L287)

Determines whether the enter picture in picture condition applies.

#### Returns

`boolean`

***

### clearInternalVideoPictureInPicturePointerMonitor()

> **clearInternalVideoPictureInPicturePointerMonitor**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:573](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L573)

Stops native PiP cursor polling and clears the renderer hover state.

#### Returns

`void`

***

### clearInternalVideoPictureInPictureReassertions()

> **clearInternalVideoPictureInPictureReassertions**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:540](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L540)

Clears the internal video picture in picture reassertions.

#### Returns

`void`

***

### exitInternalVideoPictureInPicture()

> **exitInternalVideoPictureInPicture**(`notify?`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:473](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L473)

Performs the exit internal video picture in picture operation.

#### Parameters

##### notify?

`boolean` = `true`

#### Returns

`Promise`\<`void`\>

***

### exitPictureInPictureForTransition()

> **exitPictureInPictureForTransition**(`notify?`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:617](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L617)

Returns both content kinds to their original host before navigation or teardown.

#### Parameters

##### notify?

`boolean` = `true`

#### Returns

`Promise`\<`void`\>

***

### isAnyPictureInPictureActive()

> **isAnyPictureInPictureActive**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:194](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L194)

Determines whether the any picture in picture active condition applies.

#### Returns

`boolean`

***

### isPictureInPictureActive()

> **isPictureInPictureActive**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:189](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L189)

Determines whether the picture in picture active condition applies.

#### Returns

`boolean`

***

### notifyPictureInPictureChanged()

> **notifyPictureInPictureChanged**(`result`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:579](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L579)

Notifies the picture in picture changed.

#### Parameters

##### result

###### mode

`"window"`

The mode value.

###### status

`"entered"` \| `"exited"`

The status value.

#### Returns

`void`

***

### restorePictureInPicture()

> **restorePictureInPicture**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:328](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L328)

Restores the picture in picture.

#### Returns

`Promise`\<`void`\>

***

### restoreViewerAlwaysOnTopAfterPictureInPicture()

> **restoreViewerAlwaysOnTopAfterPictureInPicture**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:207](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L207)

Restores the viewer always on top after picture in picture.

#### Returns

`void`

***

### runPictureInPictureTransition()

> `private` **runPictureInPictureTransition**\<`T`\>(`operation`): `Promise`\<`T`\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:603](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L603)

Runs one presentation operation after the previous transfer has settled.

#### Type Parameters

##### T

`T`

#### Parameters

##### operation

() => `Promise`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### scheduleInternalVideoPictureInPictureReassertion()

> **scheduleInternalVideoPictureInPictureReassertion**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:523](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L523)

Schedules the internal video picture in picture reassertion.

#### Returns

`void`

***

### setPictureInPicturePlacement()

> **setPictureInPicturePlacement**(`preference`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:232](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L232)

Sets the picture in picture placement.

#### Parameters

##### preference

[`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/)

#### Returns

`void`

***

### setPictureInPicturePlacementRecorder()

> **setPictureInPicturePlacementRecorder**(`recorder`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:240](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L240)

Sets the picture in picture placement recorder.

#### Parameters

##### recorder

(`placement`) => `void` \| `Promise`\<`void`\>

#### Returns

`void`

***

### setPictureInPicturePortraitSize()

> **setPictureInPicturePortraitSize**(`preference`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:219](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L219)

Sets the picture in picture portrait size.

#### Parameters

##### preference

[`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)

#### Returns

`void`

***

### setPictureInPictureSize()

> **setPictureInPictureSize**(`preference`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:213](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L213)

Sets the picture in picture size.

#### Parameters

##### preference

[`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)

#### Returns

`void`

***

### setPictureInPictureStateHandler()

> **setPictureInPictureStateHandler**(`handler`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:180](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L180)

Sets the picture in picture state handler.

#### Parameters

##### handler

(`active`) => `void`

#### Returns

`void`

***

### setPictureInPictureSubtitleScale()

> **setPictureInPictureSubtitleScale**(`scale`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:227](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L227)

Apply the common subtitle multiplier to Provider-managed PiP.

#### Parameters

##### scale

`number`

#### Returns

`Promise`\<`void`\>

***

### startInternalVideoPictureInPicturePointerMonitor()

> **startInternalVideoPictureInPicturePointerMonitor**(`video`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:552](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L552)

Tracks entry into the native PiP window. The full PiP surface is an
app-region drag target, so Chromium does not reliably emit DOM pointer
events outside the explicit no-drag controls on Windows.

#### Parameters

##### video

`BrowserWindow`

#### Returns

`void`

***

### suspendViewerAlwaysOnTopForPictureInPicture()

> **suspendViewerAlwaysOnTopForPictureInPicture**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:202](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L202)

Performs the suspend viewer always on top for picture in picture operation.

#### Returns

`void`

***

### toggleGamePictureInPicture()

> **toggleGamePictureInPicture**(): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:268](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L268)

Toggles the game picture in picture.

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### toggleInternalVideoPictureInPicture()

> **toggleInternalVideoPictureInPicture**(): `Promise`\<\{ `mode`: `"window"`; `status`: `"exited"`; \} \| \{ `mode`: `"window"`; `status`: `"no-video"`; \} \| \{ `mode`: `"window"`; `status`: `"disabled"`; \} \| \{ `mode`: `"window"`; `status`: `"entered"`; \}\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:354](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L354)

Toggles the internal video picture in picture.

#### Returns

`Promise`\<\{ `mode`: `"window"`; `status`: `"exited"`; \} \| \{ `mode`: `"window"`; `status`: `"no-video"`; \} \| \{ `mode`: `"window"`; `status`: `"disabled"`; \} \| \{ `mode`: `"window"`; `status`: `"entered"`; \}\>

***

### togglePictureInPicture()

> **togglePictureInPicture**(): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:249](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L249)

Toggles the picture in picture.

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### togglePictureInPictureWithOverlay()

> **togglePictureInPictureWithOverlay**(`toggle`): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Defined in: [src/Main/Functional/Viewer/ViewerPictureInPicture.ts:295](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerPictureInPicture.ts#L295)

Toggles the picture in picture with overlay.

#### Parameters

##### toggle

(`beforeEnter`) => `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

#### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>
