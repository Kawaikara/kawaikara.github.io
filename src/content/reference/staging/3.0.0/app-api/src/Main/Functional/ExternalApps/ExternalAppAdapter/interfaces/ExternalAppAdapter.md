---
title: "ExternalAppAdapter"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App-supplied integration. Kawaikara never evaluates remotely downloaded adapter JavaScript."
displayPath: "Main/Functional/ExternalApps/ExternalAppAdapter"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L50)

App-supplied integration. Kawaikara never evaluates remotely downloaded adapter JavaScript.

## Properties

### descriptor

> `readonly` **descriptor**: [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/"><code>ExternalAppDescriptor</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L52)

Data declaration reviewed before final registration.

## Methods

### discover()

> **discover**(): `Promise`\<\{ `version?`: `string`; \} \| `undefined`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L54)

Rechecks installation without requesting secrets or launching the app.

#### Returns

`Promise`\<\{ `version?`: `string`; \} \| `undefined`\>

### execute()

> **execute**(`request`, `host`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:61](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L61)

Validates its own action parameters and uses only permission-checked host resources.

#### Parameters

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppRequest/)

##### host

[`ExternalAppHost`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/)

#### Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>
