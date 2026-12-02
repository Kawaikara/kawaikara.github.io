---
title: "UpdateManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates update behavior."
displayPath: "Main/Manager/UpdateManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/UpdateManager/classes/UpdateManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/UpdateManager.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L39)

Coordinates update behavior.

## Constructors

### Constructor

> **new UpdateManager**(`viewerRuntime`, `logging`): `UpdateManager`

Defined in: [src/Main/Manager/UpdateManager.ts:62](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L62)

Creates an instance of UpdateManager.

#### Parameters

##### viewerRuntime

`Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"viewer"`\>

The Windows value.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

#### Returns

`UpdateManager`

## Properties

### checkRequest?

> `private` `optional` **checkRequest?**: `Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/"><code>Promise&lt;ApplicationUpdateCheckResult&gt;</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L45)

The check request value.

### currentState?

> `private` `optional` **currentState?**: [`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/"><code>ApplicationUpdatePanelState</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L49)

The current state value.

***

### downloadedState?

> `private` `optional` **downloadedState?**: [`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/"><code>ApplicationUpdatePanelState</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:55](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L55)

Retains a verified download so a recoverable installation failure need not redownload it.

***

### downloadRequest?

> `private` `optional` **downloadRequest?**: `Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/"><code>Promise&lt;ApplicationUpdatePanelState&gt;</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L47)

The download request value.

***

### installingUpdate

> `private` **installingUpdate**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:51](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L51)

The installing update value.

***

### installLifecycle?

> `private` `optional` **installLifecycle?**: [`UpdateInstallLifecycle`](/api/staging/3.0.0/app/Main/Functional/Update/UpdateInstallation/interfaces/UpdateInstallLifecycle/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Update/UpdateInstallation/interfaces/UpdateInstallLifecycle/"><code>UpdateInstallLifecycle</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:59](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L59)

Reversible application-specific install preparation.

***

### installRequest?

> `private` `optional` **installRequest?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:53](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L53)

The pending preparation request, distinct from a committed installer handoff.

***

### nativeUpdateReady

> `private` **nativeUpdateReady**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:57](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L57)

Whether Squirrel has finished staging the current download.

***

### preferences?

> `private` `optional` **preferences?**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/"><code>PreferenceState</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L43)

The preferences value.

***

### updateLog

> `private` `readonly` **updateLog**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Manager/UpdateManager.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L41)

The update log value.

***

### viewerRuntime

> `private` `readonly` **viewerRuntime**: `Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"viewer"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/"><code>Pick&lt;ViewerRuntime, &quot;viewer&quot;&gt;</code></a></span>

Defined in: [src/Main/Manager/UpdateManager.ts:64](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L64)

The Windows value.

## Methods

### applyBuildChannel()

> `private` **applyBuildChannel**(): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:94](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L94)

Applies the build channel.

#### Returns

`void`

***

### checkAtStartup()

> **checkAtStartup**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UpdateManager.ts:126](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L126)

Performs the check at startup operation.

#### Returns

`Promise`\<`void`\>

***

### checkForUpdates()

> **checkForUpdates**(): `Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:132](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L132)

Performs the check for updates operation.

#### Returns

`Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

***

### checkForUpdatesInternal()

> `private` **checkForUpdatesInternal**(`origin`): `Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:267](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L267)

Performs the check for updates internal operation.

#### Parameters

##### origin

`"manual"` \| `"automatic"`

#### Returns

`Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

***

### completeDownload()

> `private` **completeDownload**(`downloaded`): `Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:516](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L516)

Continues a verified download without asking for a second installation approval.

#### Parameters

##### downloaded

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

***

### configure()

> **configure**(`preferences`): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:88](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L88)

Performs the configure operation.

#### Parameters

##### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

#### Returns

`void`

***

### downloadUpdate()

> **downloadUpdate**(): `Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:147](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L147)

Starts the user-approved download, installation and restart as one operation.

#### Returns

`Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

***

### finishCheckState()

> `private` **finishCheckState**(`state`): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:578](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L578)

Performs the finish check state operation.

#### Parameters

##### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`void`

***

### getState()

> **getState**(): [`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`

Defined in: [src/Main/Manager/UpdateManager.ts:137](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L137)

Returns the state.

#### Returns

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`

***

### installUpdate()

> **installUpdate**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UpdateManager.ts:170](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L170)

Installs the update.

#### Returns

`Promise`\<`void`\>

***

### isInstalling()

> **isInstalling**(): `boolean`

Defined in: [src/Main/Manager/UpdateManager.ts:142](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L142)

Determines whether the installing condition applies.

#### Returns

`boolean`

***

### performCheck()

> `private` **performCheck**(`origin`): `Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:297](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L297)

Performs the perform check operation.

#### Parameters

##### origin

`"manual"` \| `"automatic"`

#### Returns

`Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

***

### performDownload()

> `private` **performDownload**(`available`, `presentAutomatically?`): `Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:445](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L445)

Performs the perform download operation.

#### Parameters

##### available

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

##### presentAutomatically?

`boolean` = `false`

#### Returns

`Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

***

### performInstallation()

> `private` **performInstallation**(`downloaded`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/UpdateManager.ts:192](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L192)

Validates native staging before any application resources are released.

#### Parameters

##### downloaded

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`Promise`\<`void`\>

***

### presentState()

> `private` **presentState**(`state`): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:541](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L541)

Performs the present state operation.

#### Parameters

##### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`void`

***

### recordTestState()

> `private` **recordTestState**(`state`): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:555](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L555)

Exposes test-only phase diagnostics without adding a production IPC/debug endpoint.

#### Parameters

##### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`void`

***

### setInstallLifecycle()

> **setInstallLifecycle**(`lifecycle`): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:83](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L83)

Connects reversible shutdown preparation after the other managers are initialized.

#### Parameters

##### lifecycle

[`UpdateInstallLifecycle`](/api/staging/3.0.0/app/Main/Functional/Update/UpdateInstallation/interfaces/UpdateInstallLifecycle/)

#### Returns

`void`

***

### updateState()

> `private` **updateState**(`state`): `void`

Defined in: [src/Main/Manager/UpdateManager.ts:548](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L548)

Updates the state.

#### Parameters

##### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

#### Returns

`void`

***

### waitForUpdateSignal()

> `private` **waitForUpdateSignal**(): `Promise`\<[`ApplicationUpdateSignal`](/api/staging/3.0.0/app/Main/Functional/Update/ApplicationUpdates/interfaces/ApplicationUpdateSignal/)\>

Defined in: [src/Main/Manager/UpdateManager.ts:384](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/UpdateManager.ts#L384)

Waits for the for update signal.

#### Returns

`Promise`\<[`ApplicationUpdateSignal`](/api/staging/3.0.0/app/Main/Functional/Update/ApplicationUpdates/interfaces/ApplicationUpdateSignal/)\>
