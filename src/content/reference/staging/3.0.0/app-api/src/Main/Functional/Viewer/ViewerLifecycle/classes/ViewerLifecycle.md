---
title: "ViewerLifecycle"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates viewer shutdown, update preparation, and recovery."
displayPath: "Main/Functional/Viewer/ViewerLifecycle"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Viewer/ViewerLifecycle/classes/ViewerLifecycle.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:93](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L93)

Coordinates viewer shutdown, update preparation, and recovery.

## Constructors

### Constructor

> **new ViewerLifecycle**(`host`, `logging`): `ViewerLifecycle`

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:97](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L97)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`ViewerLifecycleHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerLifecycle/interfaces/ViewerLifecycleHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

#### Returns

`ViewerLifecycle`

## Properties

### disposal?

> `private` `optional` **disposal?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:114](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L114)

One terminal cleanup shared by repeated shutdown requests.

### disposing

> **disposing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:105](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L105)

The disposing value.

***

### host

> `private` `readonly` **host**: [`ViewerLifecycleHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerLifecycle/interfaces/ViewerLifecycleHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerLifecycle/interfaces/ViewerLifecycleHost/"><code>ViewerLifecycleHost</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:98](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L98)

Cross-feature capabilities.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:95](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L95)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:99](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L99)

Renderer logging service.

***

### preparingUpdate

> **preparingUpdate**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:259](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L259)

Reversible request gate while an installer is being prepared.

***

### viewerClosePreparation?

> `optional` **viewerClosePreparation?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:111](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L111)

The viewer close preparation value.

***

### viewerClosePrepared

> **viewerClosePrepared**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:108](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L108)

The viewer close prepared value.

## Methods

### areViewerRequestsAccepted()

> **areViewerRequestsAccepted**(): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:271](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L271)

Reports whether user and Provider requests may start new work.

#### Returns

`boolean`

***

### assertViewerRequestsAccepted()

> **assertViewerRequestsAccepted**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:261](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L261)

Rejects late external work without preventing internal cleanup/restore operations.

#### Returns

`void`

***

### beginViewerShutdown()

> **beginViewerShutdown**(): `void`

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:267](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L267)

Closes the application request gate before asynchronous feature teardown starts.

#### Returns

`void`

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:117](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L117)

Stops requests and attempts every feature cleanup even when one fails.

#### Returns

`Promise`\<`void`\>

***

### handleViewerClosed()

> **handleViewerClosed**(`viewerWindow`, `overlaySurface`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:222](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L222)

Releases feature state after native viewer teardown.

#### Parameters

##### viewerWindow

`BrowserWindow`

##### overlaySurface

`WebContentsView`

#### Returns

`void`

***

### prepareForUpdateInstallation()

> **prepareForUpdateInstallation**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:153](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L153)

Flushes Chromium data and releases MPV without destroying interactive app managers.

#### Returns

`Promise`\<`void`\>

***

### prepareViewerWindowClose()

> **prepareViewerWindowClose**(`viewer`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:192](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L192)

Prepares the viewer window close.

#### Parameters

##### viewer

`BrowserWindow`

#### Returns

`Promise`\<`void`\>

***

### recoverAfterFailedUpdate()

> **recoverAfterFailedUpdate**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Viewer/ViewerLifecycle.ts:185](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Viewer/ViewerLifecycle.ts#L185)

Recreates detached Video resources and leaves the error overlay dismissible.

#### Returns

`Promise`\<`void`\>
