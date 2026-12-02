---
title: "ViewerController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns viewer state and lifecycle independently of application composition."
displayPath: "Main/Functional/Viewer/ViewerController"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Viewer/ViewerController/classes/ViewerController.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Viewer/ViewerController.ts:114](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L114)

Owns viewer state and lifecycle independently of application composition.

## Constructors

### Constructor

> **new ViewerController**(`host`, `logging`): `ViewerController`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:118](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L118)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`ViewerControllerHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerController/interfaces/ViewerControllerHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

#### Returns

`ViewerController`

## Properties

### appLocale

> **appLocale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/) = `'system'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:129](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L129)

The app locale value.

### appTheme

> **appTheme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/) = `'dark'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/"><code>AppTheme</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:132](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L132)

The app theme value.

***

### appTitle

> **appTitle**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:126](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L126)

The app title value.

***

### closeMenuOnEscape

> **closeMenuOnEscape**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `true`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:165](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L165)

The close menu on escape value.

***

### closeMenuOnOutsideClick

> **closeMenuOnOutsideClick**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `true`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:168](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L168)

The close menu on outside click value.

***

### host

> `private` `readonly` **host**: [`ViewerControllerHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerController/interfaces/ViewerControllerHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerController/interfaces/ViewerControllerHost/"><code>ViewerControllerHost</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:119](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L119)

Cross-feature capabilities.

***

### internalVideoVisible

> **internalVideoVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:153](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L153)

The internal video visible value.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:116](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L116)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:120](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L120)

Renderer logging service.

***

### overlayRevealTimer?

> `optional` **overlayRevealTimer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:171](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L171)

The overlay reveal timer value.

***

### overlaySurface?

> `optional` **overlaySurface?**: `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:138](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L138)

The retained Menu, Preferences, and Update renderer.

***

### overlayView

> **overlayView**: [`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/) = `'menu'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/"><code>OverlayView</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:159](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L159)

The overlay view value.

***

### overlayVisible

> **overlayVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:156](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L156)

The overlay visible value.

***

### restoreMenuAfterPictureInPicture

> **restoreMenuAfterPictureInPicture**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:162](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L162)

The restore menu after picture in picture value.

***

### siteTransitionStartedAt

> **siteTransitionStartedAt**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:150](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L150)

Start time used to diagnose blank-surface latency without logging URLs.

***

### siteTransitionState?

> `optional` **siteTransitionState?**: [`SiteTransitionState`](/api/staging/3.0.0/app/Common/SiteTransition/interfaces/SiteTransitionState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/SiteTransition/interfaces/SiteTransitionState/"><code>SiteTransitionState</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:141](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L141)

Latest queued Provider lifecycle feedback.

***

### siteTransitionSurfaceReady?

> `optional` **siteTransitionSurfaceReady?**: `Promise`\<`boolean`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;boolean&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:144](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L144)

Initial app-owned backing-page navigation, independent of remote sites.

***

### siteTransitionSurfaceRevision

> **siteTransitionSurfaceRevision**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:147](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L147)

Rejects stale asynchronous backing-page updates.

***

### systemLocale

> **systemLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `'en-US'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:135](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L135)

The system locale value.

## Methods

### clearOverlayRevealTimer()

> **clearOverlayRevealTimer**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:696](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L696)

Clears the overlay reveal timer.

#### Returns

`void`

***

### createWindows()

> **createWindows**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:174](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L174)

Creates the Windows.

#### Returns

`void`

***

### focusUnderlyingLogViewer()

> **focusUnderlyingLogViewer**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:555](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L555)

Closing a log viewer must not create menu/preferences or focus a hidden surface.

#### Returns

`void`

***

### focusViewer()

> **focusViewer**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:592](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L592)

Performs the focus viewer operation.

#### Returns

`void`

***

### getActiveViewerWebContents()

> **getActiveViewerWebContents**(): `WebContents` \| `undefined`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:703](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L703)

Returns the active viewer web contents.

#### Returns

`WebContents` \| `undefined`

***

### getViewerSurfaceColor()

> **getViewerSurfaceColor**(): `string`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:363](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L363)

Returns the native backing color shown between Provider documents.

#### Returns

`string`

***

### hideOverlay()

> **hideOverlay**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:540](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L540)

Performs the hide overlay operation.

#### Returns

`void`

***

### isAppFullScreen()

> **isAppFullScreen**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:459](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L459)

Determines whether the app full screen condition applies.

#### Returns

`boolean`

***

### listDisplays()

> **listDisplays**(): [`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:311](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L311)

Lists the displays.

#### Returns

[`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]

***

### loadOverlay()

> **loadOverlay**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:294](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L294)

Loads the overlay.

#### Returns

`Promise`\<`void`\>

***

### notifyDevelopmentStateChanged()

> **notifyDevelopmentStateChanged**(`state`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:467](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L467)

Notifies the development state changed.

#### Parameters

##### state

[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)

#### Returns

`void`

***

### notifySiteTransition()

> **notifySiteTransition**(`state`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:368](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L368)

Tracks handoff timing, retaining the outgoing view until native replacement.

#### Parameters

##### state

[`SiteTransitionState`](/api/staging/3.0.0/app/Common/SiteTransition/interfaces/SiteTransitionState/)

#### Returns

`void`

***

### prepareForSiteActivation()

> **prepareForSiteActivation**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:731](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L731)

Suspends the outgoing content before a Provider activates a site surface.

#### Returns

`Promise`\<`void`\>

***

### prepareOverlayForPictureInPicture()

> **prepareOverlayForPictureInPicture**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:563](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L563)

Prepares the overlay for picture in picture.

#### Returns

`boolean`

***

### refreshActiveContentSurface()

> **refreshActiveContentSurface**(`reason`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:610](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L610)

Re-presents the active Chromium surface after native window activation.

#### Parameters

##### reason

`string`

#### Returns

`void`

***

### reloadViewer()

> **reloadViewer**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:342](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L342)

Performs the reload viewer operation.

#### Returns

`void`

***

### renderSiteTransitionSurface()

> **renderSiteTransitionSurface**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:389](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L389)

Updates only the persistent app-owned viewer document, without another load.

#### Returns

`void`

***

### requireActiveViewerWebContents()

> **requireActiveViewerWebContents**(): `WebContents`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:709](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L709)

Performs the require active viewer web contents operation.

#### Returns

`WebContents`

***

### requireOverlaySurface()

> **requireOverlaySurface**(): `WebContentsView`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:720](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L720)

Returns the retained app-owned overlay view.

#### Returns

`WebContentsView`

***

### restoreOverlayAfterPictureInPicture()

> **restoreOverlayAfterPictureInPicture**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:572](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L572)

Restores the overlay after picture in picture.

#### Returns

`void`

***

### revealActiveSiteView()

> **revealActiveSiteView**(`contents`, `reason`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:426](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L426)

Presents the active document at DOM readiness, not after slow subresources finish.

#### Parameters

##### contents

`WebContents`

##### reason

`string`

#### Returns

`void`

***

### revealOverlay()

> **revealOverlay**(`overlay`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:672](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L672)

Performs the reveal overlay operation.

#### Parameters

##### overlay

`WebContentsView`

#### Returns

`void`

***

### setAppLocale()

> **setAppLocale**(`locale`, `systemLocale`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:332](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L332)

Sets the app locale.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### systemLocale

`string`

#### Returns

`void`

***

### setAppTheme()

> **setAppTheme**(`theme`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:347](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L347)

Sets the app theme.

#### Parameters

##### theme

[`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)

#### Returns

`void`

***

### setMenuDismissBehavior()

> **setMenuDismissBehavior**(`closeOnEscape`, `closeOnOutsideClick`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:302](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L302)

Sets the menu dismiss behavior.

#### Parameters

##### closeOnEscape

`boolean`

##### closeOnOutsideClick

`boolean`

#### Returns

`void`

***

### showExternalAppApproval()

> **showExternalAppApproval**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:510](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L510)

Presents permission consent without opening the menu or preferences.

#### Returns

`void`

***

### showExternalAppOverlay()

> **showExternalAppOverlay**(`request`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:520](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L520)

Presents setup without switching, reloading or replacing the active Provider surface.

#### Parameters

##### request

[`ExternalAppSetupRequest`](/api/staging/3.0.0/app/Common/ExternalAppResources/interfaces/ExternalAppSetupRequest/)

#### Returns

`void`

***

### showOverlay()

> **showOverlay**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:478](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L478)

Performs the show overlay operation.

#### Returns

`void`

***

### showPreferencesOverlay()

> **showPreferencesOverlay**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:488](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L488)

Performs the show preferences overlay operation.

#### Returns

`void`

***

### showUpdateOverlay()

> **showUpdateOverlay**(`state`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:500](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L500)

Performs the show update overlay operation.

#### Parameters

##### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`void`

***

### syncOverlayBounds()

> **syncOverlayBounds**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:650](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L650)

Performs the sync overlay bounds operation.

#### Returns

`void`

***

### toggleOverlay()

> **toggleOverlay**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:579](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L579)

Toggles the overlay.

#### Returns

`void`

***

### updateUpdateOverlay()

> **updateUpdateOverlay**(`state`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerController.ts:530](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerController.ts#L530)

Updates the update overlay.

#### Parameters

##### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`void`
