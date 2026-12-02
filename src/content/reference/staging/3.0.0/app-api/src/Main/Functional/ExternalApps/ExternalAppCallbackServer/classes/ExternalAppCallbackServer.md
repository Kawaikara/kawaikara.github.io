---
title: "ExternalAppCallbackServer"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns a loopback-only, authenticated transport without interpreting app actions."
displayPath: "Main/Functional/ExternalApps/ExternalAppCallbackServer"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppCallbackServer/classes/ExternalAppCallbackServer.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L68)

Owns a loopback-only, authenticated transport without interpreting app actions.

## Constructors

### Constructor

> **new ExternalAppCallbackServer**(`logger`): `ExternalAppCallbackServer`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:75](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L75)

Creates a callback server bound to one scoped application logger.

#### Parameters

##### logger

[`ExternalAppCallbackLogger`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/interfaces/ExternalAppCallbackLogger/)

Scoped logger receiving callback lifecycle entries.

#### Returns

`ExternalAppCallbackServer`

## Properties

### logger

> `private` `readonly` **logger**: [`ExternalAppCallbackLogger`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/interfaces/ExternalAppCallbackLogger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/interfaces/ExternalAppCallbackLogger/"><code>ExternalAppCallbackLogger</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:77](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L77)

Scoped logger receiving callback lifecycle entries.

### pending

> `private` `readonly` **pending**: `Map`\<`string`, [`PendingCallbackRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/InternalDeclarations/interfaces/PendingCallbackRequest/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/InternalDeclarations/interfaces/PendingCallbackRequest/"><code>Map&lt;string, PendingCallbackRequest&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:70](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L70)

Pending requests keyed by their opaque identities.

***

### startPromise?

> `private` `optional` **startPromise?**: `Promise`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:72](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L72)

Shared lazy-start operation and resolved listening port.

## Methods

### cancel()

> **cancel**(`requestId`): `void`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:123](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L123)

Stops tracking one pending request.

#### Parameters

##### requestId

`string`

#### Returns

`void`

***

### createRequest()

> **createRequest**(`options?`): `Promise`\<[`ExternalAppCallback`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppCallback/)\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:85](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L85)

Creates an authenticated request descriptor after the server is listening.

#### Parameters

##### options?

[`ExternalAppCallbackOptions`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/interfaces/ExternalAppCallbackOptions/) = `{}`

Invocation resources and the adapter's event validator/handler.

#### Returns

`Promise`\<[`ExternalAppCallback`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppCallback/)\>

Request ID, loopback callback URL and bearer token for the external app.

#### Throws

Listener startup errors; no request is retained until startup succeeds.

***

### ensureStarted()

> `private` **ensureStarted**(): `Promise`\<`number`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:132](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L132)

Lazily starts the callback listener and returns its ephemeral port.

#### Returns

`Promise`\<`number`\>

***

### handleRequest()

> `private` **handleRequest**(`request`, `response`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:167](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L167)

Validates and records one callback request without exposing app state.

#### Parameters

##### request

`IncomingMessage`

##### response

`ServerResponse`

#### Returns

`Promise`\<`void`\>
