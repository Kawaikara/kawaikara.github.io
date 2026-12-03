---
title: "ProviderBridgeRequest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Provider resolution belongs to the same catalog snapshot as its authority."
displayPath: "Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/ProviderBridgeRequest.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1047](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1047)

Provider resolution belongs to the same catalog snapshot as its authority.

## Extends

- [`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/)

## Properties

### authorization

> **authorization**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1042](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1042)

Captured token; session rotation invalidates this operation.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`authorization`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#authorization)

### client

> **client**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1031](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1031)

Validated browser-extension origin.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`client`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#client)

***

### generation

> **generation**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1035](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1035)

Bridge generation captured before asynchronous body and consent processing.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`generation`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#generation)

***

### instance

> **instance**: `string` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | undefined</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1033](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1033)

Optional installation/profile identity supplied by the extension.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`instance`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#instance)

***

### provider

> **provider**: [`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/"><code>WebExtensionProvider</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1049](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1049)

Provider descriptor from the captured catalog.

***

### response

> **response**: `ServerResponse`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>ServerResponse</code></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1037](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1037)

Response lifetime used to reject an abandoned consent operation.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`response`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#response)

***

### session

> **session**: [`BrowserClient`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BrowserClient/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BrowserClient/"><code>BrowserClient</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1029](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1029)

Mutable session whose identity must be rechecked after consent.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`session`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#session)

***

### snapshot

> **snapshot**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1044](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1044)

Catalog and grants resolved together before provider dispatch.

#### desktop

> **desktop**: \{ `appPath`: `string`; `channel`: `string`; `name`: `string`; `profileId`: `string`; `runtime`: `string`; `version`: `string`; \} \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>{ appPath: string; channel: string; name: string; profileId: string; runtime: string; version: string; } | undefined</code></a></span>

Public desktop identity for the extension UI.

##### Union Members

###### Type Literal

\{ `appPath`: `string`; `channel`: `string`; `name`: `string`; `profileId`: `string`; `runtime`: `string`; `version`: `string`; \}

###### appPath

> **appPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The app path value.

###### channel

> **channel**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The channel value.

###### name

> **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The name value.

###### profileId

> **profileId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The profile ID value.

###### runtime

> **runtime**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The runtime value.

###### version

> **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The version value.

***

`undefined`

#### grants

> **grants**: [`Grant`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/Grant/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/Grant/"><code>Grant[]</code></a></span>

Session grants still valid against this catalog.

#### launchUrl

> **launchUrl**: `string` \| `null`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | null</code></a></span>

Optional desktop wake URL; excluded from credential handling.

#### providers

> **providers**: [`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/"><code>WebExtensionProvider[]</code></a></span>

Current validated Provider descriptors.

#### revision

> **revision**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

#### version

> **version**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `2`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Bridge snapshot protocol version.

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`snapshot`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#snapshot)

## Methods

### reply()

> **reply**(`status`, `body`): `void`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1027](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1027)

Sends the bounded protocol result through this request’s response.

#### Parameters

##### status

`number`

##### body

`unknown`

#### Returns

`void`

#### Inherited from

[`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/).[`reply`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/#reply)
