---
title: "WebExtensionBridgeOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Desktop dependencies, kept separate from the transport for tests and reuse."
displayPath: "Main/Functional/ExternalApps/WebExtensionBridge"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionBridge/interfaces/WebExtensionBridgeOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:61](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L61)

Desktop dependencies, kept separate from the transport for tests and reuse.

## Properties

### desktop?

> `optional` **desktop?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:73](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L73)

Authenticated instance details; never exposed by public discovery.

#### appPath

> **appPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The app path value.

#### channel

> **channel**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The channel value.

#### name

> **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The name value.

#### profileId

> **profileId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The profile ID value.

#### runtime

> **runtime**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The runtime value.

#### version

> **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The version value.

### development?

> `optional` **development?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:65](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L65)

Whether the development option is enabled.

***

### launchUrl?

> `optional` **launchUrl?**: `string` \| `null`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | null</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L71)

Null when this runtime cannot be launched by the OS (unpackaged macOS/Linux).

***

### statePath

> **statePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:63](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L63)

Credential file inside the current desktop profile.

## Methods

### confirm()

> **confirm**(`detail`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:99](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L99)

Confirms pairing or a scoped permission request in trusted desktop UI.

#### Parameters

##### detail

`string`

#### Returns

`Promise`\<`boolean`\>

***

### execute()

> **execute**(`providerId`, `action`, `url`, `settings`): `Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionResult/)\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:92](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L92)

Performs the desktop operation after current authorization is checked.

#### Parameters

##### providerId

`string`

##### action

`string`

##### url

`string`

##### settings

`Readonly`\<`Record`\<`string`, `boolean`\>\>

#### Returns

`Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionResult/)\>

***

### focus()?

> `optional` **focus**(): `void`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:88](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L88)

Focuses the authenticated running app without an OS protocol round trip.

#### Returns

`void`

***

### pageImage()?

> `optional` **pageImage**(): `Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:69](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L69)

Performs the page image operation.

#### Returns

`Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

***

### pageLabels()?

> `optional` **pageLabels**(): [`ConnectionPageLabels`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ConnectionPage/interfaces/ConnectionPageLabels/)

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:67](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L67)

Performs the page labels operation.

#### Returns

[`ConnectionPageLabels`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ConnectionPage/interfaces/ConnectionPageLabels/)

***

### providers()

> **providers**(): [`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:90](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L90)

Reads all currently installed Provider declarations.

#### Returns

[`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]
