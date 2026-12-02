---
title: "ViewerDiagnostics"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns diagnostics state and lifecycle independently of application composition."
displayPath: "Main/Functional/Viewer/ViewerDiagnostics"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Viewer/ViewerDiagnostics/classes/ViewerDiagnostics.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L41)

Owns diagnostics state and lifecycle independently of application composition.

## Constructors

### Constructor

> **new ViewerDiagnostics**(`host`, `logging`): `ViewerDiagnostics`

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L45)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`ViewerDiagnosticsHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerDiagnostics/interfaces/ViewerDiagnosticsHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

#### Returns

`ViewerDiagnostics`

## Properties

### configuredDevToolsContents

> `readonly` **configuredDevToolsContents**: `WeakSet`\<`WebContents`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet"><code>WeakSet&lt;WebContents&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:118](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L118)

The configured dev tools contents value.

### configuredDevToolsWindows

> `readonly` **configuredDevToolsWindows**: `WeakSet`\<`BrowserWindow`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet"><code>WeakSet&lt;BrowserWindow&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:121](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L121)

The configured dev tools Windows value.

***

### detachedDevToolsBounds?

> `optional` **detachedDevToolsBounds?**: `Rectangle`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Rectangle</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:115](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L115)

The detached dev tools bounds value.

***

### devToolsMode

> **devToolsMode**: [`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/) = `'detach'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/"><code>DevToolsMode</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:106](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L106)

The dev tools mode value.

***

### host

> `private` `readonly` **host**: [`ViewerDiagnosticsHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerDiagnostics/interfaces/ViewerDiagnosticsHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerDiagnostics/interfaces/ViewerDiagnosticsHost/"><code>ViewerDiagnosticsHost</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:46](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L46)

Cross-feature capabilities.

***

### keepSiteDevToolsOpen

> **keepSiteDevToolsOpen**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:112](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L112)

The keep site dev tools open value.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L43)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L47)

Renderer logging service.

***

### logViewer

> `readonly` **logViewer**: [`DetachableWindowSurface`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface/"><code>DetachableWindowSurface</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:53](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L53)

Dedicated host lifecycle, independent of Provider and overlay renderers.

***

### openDevToolsOnInitialSite

> **openDevToolsOnInitialSite**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:109](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L109)

The open dev tools on initial site value.

## Methods

### commandLogViewer()

> **commandLogViewer**(`senderId`, `command`): `Promise`\<[`LogViewerHostState`](/api/staging/3.0.0/app/Common/LogViewer/interfaces/LogViewerHostState/)\>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:88](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L88)

Only the app overlay may open a viewer; only that viewer may move or close itself.

#### Parameters

##### senderId

`number`

##### command

`unknown`

#### Returns

`Promise`\<[`LogViewerHostState`](/api/staging/3.0.0/app/Common/LogViewer/interfaces/LogViewerHostState/)\>

***

### configureDevToolsWebContents()

> **configureDevToolsWebContents**(`inspectedContents`, `windowLookupAttempt?`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:159](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L159)

Performs the configure dev tools web contents operation.

#### Parameters

##### inspectedContents

`WebContents`

##### windowLookupAttempt?

`number` = `0`

#### Returns

`void`

***

### configureStartupDevTools()

> **configureStartupDevTools**(`openOnStartup`, `mode`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:135](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L135)

Performs the configure startup dev tools operation.

#### Parameters

##### openOnStartup

`boolean`

##### mode

[`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)

#### Returns

`void`

***

### getLogViewerState()

> **getLogViewerState**(`detached?`): [`LogViewerHostState`](/api/staging/3.0.0/app/Common/LogViewer/interfaces/LogViewerHostState/)

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:72](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L72)

Combines native placement with the current app appearance for the log renderer.

#### Parameters

##### detached?

`boolean` = `...`

#### Returns

[`LogViewerHostState`](/api/staging/3.0.0/app/Common/LogViewer/interfaces/LogViewerHostState/)

***

### openActiveSiteDevTools()

> **openActiveSiteDevTools**(`activate`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:146](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L146)

Opens the active site dev tools.

#### Parameters

##### activate

`boolean`

#### Returns

`void`

***

### openDevTools()

> **openDevTools**(`mode`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L124)

Opens the dev tools.

#### Parameters

##### mode

[`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)

#### Returns

`void`

***

### setDevToolsMode()

> **setDevToolsMode**(`mode`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:141](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L141)

Sets the dev tools mode.

#### Parameters

##### mode

[`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)

#### Returns

`void`
