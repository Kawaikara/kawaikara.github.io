---
title: "BridgeRequestContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Transport lifetime shared by one authenticated request and its consent operation."
displayPath: "Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/BridgeRequestContext.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1025](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1025)

Transport lifetime shared by one authenticated request and its consent operation.

## Extended by

- [`AuthorizedBridgeRequest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/AuthorizedBridgeRequest/)

## Properties

### client

> **client**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1031](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1031)

Validated browser-extension origin.

### generation

> **generation**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1035](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1035)

Bridge generation captured before asynchronous body and consent processing.

***

### instance

> **instance**: `string` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | undefined</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1033](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1033)

Optional installation/profile identity supplied by the extension.

***

### response

> **response**: `ServerResponse`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>ServerResponse</code></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1037](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1037)

Response lifetime used to reject an abandoned consent operation.

***

### session

> **session**: [`BrowserClient`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BrowserClient/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BrowserClient/"><code>BrowserClient</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1029](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1029)

Mutable session whose identity must be rechecked after consent.

## Methods

### reply()

> **reply**(`status`, `body`): `void`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionBridge.ts:1027](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionBridge.ts#L1027)

Sends the bounded protocol result through this request’s response.

#### Parameters

##### status

`number`

##### body

`unknown`

#### Returns

`void`
