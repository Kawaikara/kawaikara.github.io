---
title: "ExternalAppIntegration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Provider-owned adapter for an external application's protocol. The host supplies discovery, native launch, callbacks and resource permissions. Only code shipped in the loaded Bundle implements this contract; manifests never supply executable code."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppIntegration.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:129](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L129)

Provider-owned adapter for an external application's protocol.
The host supplies discovery, native launch, callbacks and resource permissions.
Only code shipped in the loaded Bundle implements this contract; manifests never supply executable code.

## Properties

### descriptor

> `readonly` **descriptor**: [`ExternalAppDescriptor`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppDescriptor/"><code>ExternalAppDescriptor</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:131](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L131)

Application-owned identity, actions and permission requirements.

### protocol

> `readonly` **protocol**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:133](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L133)

Registered custom URL scheme; http, file and other general-purpose schemes are forbidden.

## Methods

### createLaunchUrl()

> **createLaunchUrl**(`request`, `context`): `string`

Defined in: [packages/site-api/src/ExternalApps.ts:141](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L141)

Serializes an app-specific request using only scoped host resources.

#### Parameters

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppRequest/)

Provider-selected action and opaque parameters.

##### context

[`ExternalAppLaunchContext`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppLaunchContext/)

URL capability and invocation callback credentials.

#### Returns

`string`

A URL using exactly this integration's declared protocol.

#### Throws

Invalid app-specific parameters or denied host access.

***

### onEvent()?

> `optional` **onEvent**(`value`, `requestId`): `boolean`

Defined in: [packages/site-api/src/ExternalApps.ts:152](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L152)

Validates authenticated app-specific events; the host does not interpret their payload.

#### Parameters

##### value

`unknown`

Untrusted decoded event, bounded by the host transport.

##### requestId

`string`

Expected host-issued correlation ID.

#### Returns

`boolean`

True to retire the callback after the fixed duplicate-delivery grace period.

#### Throws

Invalid app-specific event data.
