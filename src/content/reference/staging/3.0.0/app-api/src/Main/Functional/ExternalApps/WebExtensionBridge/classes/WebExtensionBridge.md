---
title: "WebExtensionBridge"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Authenticated loopback adapter; no Electron or OS-specific APIs are needed."
displayPath: "Main/Functional/ExternalApps/WebExtensionBridge"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionBridge/classes/WebExtensionBridge.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:103](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L103)

Authenticated loopback adapter; no Electron or OS-specific APIs are needed.

## Constructors

### Constructor

> **new WebExtensionBridge**(`options`): `WebExtensionBridge`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:140](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L140)

Builds an inert bridge; start is explicit.

#### Parameters

##### options

[`WebExtensionBridgeOptions`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/interfaces/WebExtensionBridgeOptions/)

The options value.

#### Returns

`WebExtensionBridge`

## Properties

### busy

> `private` **busy**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:132](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L132)

Serializes consent dialogs and prevents duplicate operation submission.

### discoveryServer?

> `private` `optional` **discoveryServer?**: `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Server&lt;*typeof* IncomingMessage, *typeof* ServerResponse&gt;</code></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:112](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L112)

Stable discovery listener for code-free connection to running desktop profiles.

***

### generation

> `private` **generation**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:134](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L134)

Changes whenever setup or authorization is explicitly replaced.

***

### handoff?

> `private` `optional` **handoff?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:116](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L116)

One-use app-initiated authorization, never published by discovery.

#### development

> **development**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Whether the development option is enabled.

#### expires

> **expires**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The expires value.

#### token

> **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The token value.

***

### nextConnectAt

> `private` **nextConnectAt**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:114](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L114)

Limits unauthenticated native consent prompts.

***

### options

> `private` `readonly` **options**: [`WebExtensionBridgeOptions`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/interfaces/WebExtensionBridgeOptions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/interfaces/WebExtensionBridgeOptions/"><code>WebExtensionBridgeOptions</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:142](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L142)

The options value.

***

### requests

> `private` `readonly` **requests**: `Set`\<`string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;string&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:138](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L138)

Bounded deduplication set for side-effecting requests in this process.

***

### server?

> `private` `optional` **server?**: `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Server&lt;*typeof* IncomingMessage, *typeof* ServerResponse&gt;</code></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:110](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L110)

Active listener.

***

### setup?

> `private` `optional` **setup?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:125](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L125)

Short-lived, single-use setup credential.

#### expires

> **expires**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The expires value.

#### token

> **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The token value.

***

### state

> `private` **state**: [`BridgeState`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BridgeState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BridgeState/"><code>BridgeState</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:105](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L105)

Current persistent authorization.

***

### writes

> `private` **writes**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:136](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L136)

Serializes credential writes without discarding newer revocations.

## Methods

### completePairing()

> `private` **completePairing**(`context`, `extension`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:981](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L981)

Commits the shared pairing result after the selected consent flow has completed.

#### Parameters

##### context

[`BridgeRequestContext`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/BridgeRequestContext/)

##### extension

`unknown`

#### Returns

`Promise`\<`void`\>

***

### configureProviders()

> `private` **configureProviders**(`context`, `data`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:738](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L738)

Handles configure providers after transport authentication.

#### Parameters

##### context

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/)

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`void`\>

***

### connectClient()

> `private` **connectClient**(`context`, `data`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:654](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L654)

Handles connect client after transport authentication.

#### Parameters

##### context

[`BridgeRequestContext`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/BridgeRequestContext/)

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`void`\>

***

### connectionStatus()

> **connectionStatus**(): `object`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:252](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L252)

Public connection metadata never includes credentials.

#### Returns

`object`

##### client

> **client**: `string`

##### connected

> **connected**: `boolean`

##### connections

> **connections**: `object`[]

##### extension

> **extension**: \{ `browser`: `string`; `browserVersion?`: `string`; `connectionMode?`: `"development"` \| `"production"`; `cpu?`: `string`; `development`: `boolean`; `icon?`: `string`; `name?`: `string`; `os?`: `string`; `osVersion?`: `string`; `version`: `string`; \} \| `undefined`

###### Union Members

###### Type Literal

\{ `browser`: `string`; `browserVersion?`: `string`; `connectionMode?`: `"development"` \| `"production"`; `cpu?`: `string`; `development`: `boolean`; `icon?`: `string`; `name?`: `string`; `os?`: `string`; `osVersion?`: `string`; `version`: `string`; \}

###### browser

> **browser**: `string`

The browser value.

###### browserVersion?

> `optional` **browserVersion?**: `string`

The browser version value.

###### connectionMode?

> `optional` **connectionMode?**: `"development"` \| `"production"`

The connection mode value.

###### cpu?

> `optional` **cpu?**: `string`

The cpu value.

###### development

> **development**: `boolean`

Whether the development option is enabled.

###### icon?

> `optional` **icon?**: `string`

The icon value.

###### name?

> `optional` **name?**: `string`

The name value.

###### os?

> `optional` **os?**: `string`

The OS value.

###### osVersion?

> `optional` **osVersion?**: `string`

The OS version value.

###### version

> **version**: `string`

The version value.

***

`undefined`

##### useDevelopment

> **useDevelopment**: `boolean`

***

### createConnectionCode()

> **createConnectionCode**(): `Promise`\<`string`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:223](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L223)

Creates an expiring setup code without changing existing browser authorizations.

#### Returns

`Promise`\<`string`\>

***

### createConnectionUrl()

> **createConnectionUrl**(`development?`): `string`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:239](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L239)

Opens a two-minute connection window without revoking an existing pairing.

#### Parameters

##### development?

`boolean` = `...`

#### Returns

`string`

***

### dispatch()

> `private` **dispatch**(`context`, `data`, `route`, `mode`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:579](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L579)

Resolves provider operations against one authenticated catalog snapshot.

#### Parameters

##### context

[`BridgeRequestContext`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/BridgeRequestContext/)

##### data

`Record`\<`string`, `unknown`\>

##### route

`string` \| `undefined`

##### mode

###### automatic

`boolean`

Initial connection uses app handoff or an explicit consent prompt.

###### pairing

`boolean`

Explicit setup-token pairing bypasses established-session authentication.

#### Returns

`Promise`\<`void`\>

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:294](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L294)

Closes connections before application shutdown.

#### Returns

`Promise`\<`void`\>

***

### grantProvider()

> `private` **grantProvider**(`context`, `data`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:870](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L870)

Handles grant provider after transport authentication.

#### Parameters

##### context

[`ProviderBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/ProviderBridgeRequest/)

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`void`\>

***

### handle()

> `private` **handle**(`request`, `response`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:357](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L357)

Validates transport origin, authentication, payload size and current authorization.

#### Parameters

##### request

`IncomingMessage`

##### response

`ServerResponse`

#### Returns

`Promise`\<`void`\>

***

### invalidateCatalog()

> **invalidateCatalog**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:314](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L314)

Prunes grants immediately on Provider removal or a permission-scope change.

#### Returns

`Promise`\<`void`\>

***

### invokeProvider()

> `private` **invokeProvider**(`context`, `data`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:916](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L916)

Handles invoke provider after transport authentication.

#### Parameters

##### context

[`ProviderBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/ProviderBridgeRequest/)

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`void`\>

***

### pairClient()

> `private` **pairClient**(`context`, `data`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:711](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L711)

Handles pair client after transport authentication.

#### Parameters

##### context

[`BridgeRequestContext`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/BridgeRequestContext/)

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`void`\>

***

### persist()

> `private` **persist**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1008](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1008)

Atomically stores credentials with owner-only POSIX permissions.

#### Returns

`Promise`\<`void`\>

***

### revoke()

> **revoke**(`id?`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:281](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L281)

Immediately invalidates both active and pending connections.

#### Parameters

##### id?

`string`

#### Returns

`Promise`\<`void`\>

***

### serveConnectionPage()

> `private` **serveConnectionPage**(`request`, `response`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:543](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L543)

Serves fixed local assets after the listener/host boundary has accepted the request.

#### Parameters

##### request

`IncomingMessage`

##### response

`ServerResponse`

#### Returns

`Promise`\<`void`\>

***

### setDevelopment()

> **setDevelopment**(`value`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:273](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L273)

Persist the automatic extension selection independently of pairing.

#### Parameters

##### value

`boolean`

#### Returns

`Promise`\<`void`\>

***

### snapshot()

> `private` **snapshot**(`session?`): `object`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:321](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L321)

Produces a content-addressed snapshot; unchanged polling transfers no catalog body.

#### Parameters

##### session?

[`BrowserClient`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BrowserClient/)

#### Returns

##### desktop

> **desktop**: \{ `appPath`: `string`; `channel`: `string`; `name`: `string`; `profileId`: `string`; `runtime`: `string`; `version`: `string`; \} \| `undefined`

Public desktop identity for the extension UI.

###### Union Members

###### Type Literal

\{ `appPath`: `string`; `channel`: `string`; `name`: `string`; `profileId`: `string`; `runtime`: `string`; `version`: `string`; \}

###### appPath

> **appPath**: `string`

The app path value.

###### channel

> **channel**: `string`

The channel value.

###### name

> **name**: `string`

The name value.

###### profileId

> **profileId**: `string`

The profile ID value.

###### runtime

> **runtime**: `string`

The runtime value.

###### version

> **version**: `string`

The version value.

***

`undefined`

##### grants

> **grants**: [`Grant`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/Grant/)[]

Session grants still valid against this catalog.

##### launchUrl

> **launchUrl**: `string` \| `null`

Optional desktop wake URL; excluded from credential handling.

##### providers

> **providers**: [`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]

Current validated Provider descriptors.

##### revision

> **revision**: `string`

##### version

> **version**: `number` = `2`

Bridge snapshot protocol version.

***

### start()

> **start**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:146](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L146)

Restores pairing and binds only the IPv4 loopback interface.

#### Returns

`Promise`\<`void`\>

***

### updateProviderSettings()

> `private` **updateProviderSettings**(`context`, `data`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:848](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L848)

Handles update provider settings after transport authentication.

#### Parameters

##### context

[`ProviderBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/ProviderBridgeRequest/)

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`void`\>
