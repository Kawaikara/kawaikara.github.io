---
title: "BundleDevelopmentManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates bundle development behavior."
displayPath: "Main/Manager/BundleDevelopmentManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L40)

Coordinates bundle development behavior.

## Constructors

### Constructor

> **new BundleDevelopmentManager**(`bundles`, `stateFilePath`, `logging`): `BundleDevelopmentManager`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:57](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L57)

Creates an instance of BundleDevelopmentManager.

#### Parameters

##### bundles

[`BundleManager`](/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/)

The bundles value.

##### stateFilePath

`string`

The state file path value.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

#### Returns

`BundleDevelopmentManager`

## Properties

### bundles

> `private` `readonly` **bundles**: [`BundleManager`](/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/"><code>BundleManager</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:59](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L59)

The bundles value.

### debugger

> `private` `readonly` **debugger**: [`MainProcessDebugger`](/api/staging/3.0.0/app/Debug/MainProcessDebugger/classes/MainProcessDebugger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Debug/MainProcessDebugger/classes/MainProcessDebugger/"><code>MainProcessDebugger</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L46)

The debugger value.

***

### disposed

> `private` **disposed**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L54)

The disposed value.

***

### enabled

> `private` **enabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L50)

Whether the enabled option is enabled.

***

### initialized

> `private` **initialized**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L52)

The initialized value.

***

### listeners

> `private` `readonly` **listeners**: `Set`\<(`state`) => `void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;(state) =&gt; void&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L44)

The listeners value.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L48)

The logger value.

***

### projects

> `private` `readonly` **projects**: `Map`\<`string`, [`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/"><code>Map&lt;string, DevelopmentProjectRuntime&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L42)

The projects value.

***

### stateFilePath

> `private` `readonly` **stateFilePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:61](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L61)

The state file path value.

## Methods

### assertEnabled()

> `private` **assertEnabled**(): `void`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:411](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L411)

Asserts the enabled.

#### Returns

`void`

***

### attachFromDialog()

> **attachFromDialog**(`locale`): `Promise`\<[`DevelopmentBundleAttachResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleAttachResult/)\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:125](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L125)

Attaches the from dialog.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`DevelopmentBundleAttachResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleAttachResult/)\>

***

### buildProject()

> `private` **buildProject**(`project`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:274](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L274)

Builds the project.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

#### Returns

`Promise`\<`void`\>

***

### configure()

> **configure**(`preferences`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L84)

Performs the configure operation.

#### Parameters

##### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

#### Returns

`Promise`\<`void`\>

***

### createVsCodeConfiguration()

> **createVsCodeConfiguration**(): `string`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:220](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L220)

Creates the vs code configuration.

#### Returns

`string`

***

### detach()

> **detach**(`projectId`): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:196](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L196)

Detaches the operation.

#### Parameters

##### projectId

`string`

#### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:225](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L225)

Releases the operation.

#### Returns

`Promise`\<`void`\>

***

### emitState()

> `private` **emitState**(): `void`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:418](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L418)

Performs the emit state operation.

#### Returns

`void`

***

### enqueueBuild()

> `private` **enqueueBuild**(`project`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:266](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L266)

Performs the enqueue build operation.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

#### Returns

`Promise`\<`void`\>

***

### getState()

> **getState**(): [`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:107](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L107)

Returns the state.

#### Returns

[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)

***

### initialize()

> **initialize**(`preferences`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L68)

Initializes the operation.

#### Parameters

##### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

#### Returns

`Promise`\<`void`\>

***

### persist()

> `private` **persist**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:470](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L470)

Performs the persist operation.

#### Returns

`Promise`\<`void`\>

***

### prepareProject()

> `private` **prepareProject**(`project`, `buildImmediately`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:247](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L247)

Prepares the project.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

##### buildImmediately

`boolean`

#### Returns

`Promise`\<`void`\>

***

### readStoredProjects()

> `private` **readStoredProjects**(): `Promise`\<[`StoredDevelopmentProject`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/StoredDevelopmentProject/)[]\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:424](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L424)

Reads the stored projects.

#### Returns

`Promise`\<[`StoredDevelopmentProject`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/StoredDevelopmentProject/)[]\>

***

### rebuild()

> **rebuild**(`projectId`): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:172](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L172)

Performs the rebuild operation.

#### Parameters

##### projectId

`string`

#### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

***

### requireProject()

> `private` **requireProject**(`id`): [`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:404](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L404)

Performs the require project operation.

#### Parameters

##### id

`string`

#### Returns

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

***

### setHotReload()

> **setHotReload**(`projectId`, `enabled`): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:180](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L180)

Sets the hot reload.

#### Parameters

##### projectId

`string`

##### enabled

`boolean`

#### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

***

### setProjectFailure()

> `private` **setProjectFailure**(`project`, `error`): `void`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:389](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L389)

Sets the project failure.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

##### error

`unknown`

#### Returns

`void`

***

### shouldHandleWatchEvent()

> `private` **shouldHandleWatchEvent**(`fileName`): `boolean`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:381](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L381)

Determines whether the handle watch event condition applies.

#### Parameters

##### fileName

`string` \| `undefined`

#### Returns

`boolean`

***

### startWatching()

> `private` **startWatching**(`project`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:316](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L316)

Starts the watching.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

#### Returns

`Promise`\<`void`\>

***

### stopProject()

> `private` **stopProject**(`project`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:364](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L364)

Stops the project.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

#### Returns

`Promise`\<`void`\>

***

### stopWatching()

> `private` **stopWatching**(`project`): `void`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:357](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L357)

Stops the watching.

#### Parameters

##### project

[`DevelopmentProjectRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleDevelopment/interfaces/DevelopmentProjectRuntime/)

#### Returns

`void`

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Defined in: [src/Main/Manager/BundleDevelopmentManager.ts:119](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/BundleDevelopmentManager.ts#L119)

Subscribes to the operation.

#### Parameters

##### listener

(`state`) => `void`

#### Returns

() => `void`
