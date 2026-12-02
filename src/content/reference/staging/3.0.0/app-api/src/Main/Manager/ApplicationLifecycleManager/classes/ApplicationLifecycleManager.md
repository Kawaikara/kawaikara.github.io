---
title: "ApplicationLifecycleManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns Electron process events and requests that can arrive before ready."
displayPath: "Main/Manager/ApplicationLifecycleManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/ApplicationLifecycleManager/classes/ApplicationLifecycleManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L11)

Owns Electron process events and requests that can arrive before ready.

## Constructors

### Constructor

> **new ApplicationLifecycleManager**(`logging`, `applicationLog`): `ApplicationLifecycleManager`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L33)

Creates an instance of ApplicationLifecycleManager.

#### Parameters

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

The logging value.

##### applicationLog

`LogFunctions`

The application log value.

#### Returns

`ApplicationLifecycleManager`

## Properties

### applicationLog

> `private` `readonly` **applicationLog**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L37)

The application log value.

### externalOpenChain

> `private` **externalOpenChain**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L17)

The external open chain value.

***

### externalOpenHandler?

> `private` `optional` **externalOpenHandler?**: (`request`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(request) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L19)

Callback used to handle external open handler.

#### Parameters

##### request

[`ExternalOpenRequest`](/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/)

#### Returns

`Promise`\<`void`\>

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L35)

The logging value.

***

### pendingExternalOpenRequests

> `private` `readonly` **pendingExternalOpenRequests**: [`ExternalOpenRequest`](/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/"><code>ExternalOpenRequest[]</code></a></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L13)

The pending external open requests value.

***

### runtime?

> `private` `optional` **runtime?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L23)

The runtime value.

#### dispose

> `readonly` **dispose**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Callback used to handle dispose.

##### Returns

`Promise`\<`void`\>

#### updates

> `readonly` **updates**: [`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/"><code>UpdateManager</code></a></span>

The updates value.

***

### shutdownStarted

> `private` **shutdownStarted**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:30](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L30)

The shutdown started value.

## Methods

### activateExternalOpenHandler()

> **activateExternalOpenHandler**(`handler`): `void`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L82)

Performs the activate external open handler operation.

#### Parameters

##### handler

(`request`) => `Promise`\<`void`\>

#### Returns

`void`

***

### attachRuntime()

> **attachRuntime**(`runtime`): `void`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:67](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L67)

Attaches the runtime.

#### Parameters

##### runtime

###### dispose

() => `Promise`\<`void`\>

Callback used to handle dispose.

###### updates

[`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)

The updates value.

#### Returns

`void`

***

### dispatchExternalOpenRequest()

> `private` **dispatchExternalOpenRequest**(`request`): `void`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:92](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L92)

Performs the dispatch external open request operation.

#### Parameters

##### request

[`ExternalOpenRequest`](/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/)

#### Returns

`void`

***

### handleBeforeQuit()

> `private` **handleBeforeQuit**(`event`): `void`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:109](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L109)

Handles the before quit.

#### Parameters

##### event

#### Returns

`void`

***

### start()

> **start**(): `boolean`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L43)

Starts the operation.

#### Returns

`boolean`

***

### takeStartupRequest()

> **takeStartupRequest**(): [`ExternalOpenRequest`](/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/) \| `undefined`

Defined in: [src/Main/Manager/ApplicationLifecycleManager.ts:77](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ApplicationLifecycleManager.ts#L77)

Performs the take startup request operation.

#### Returns

[`ExternalOpenRequest`](/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/) \| `undefined`
