---
title: "CapabilityRegistry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Share contracts, never concrete Provider or Plugin class references."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/CapabilityRegistry.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L41)

Share contracts, never concrete Provider or Plugin class references.

## Methods

### get()

> **get**\<`T`\>(`token`): `T` \| `undefined`

Defined in: [packages/site-api/src/PluginAPI.ts:48](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L48)

Returns a revocable method-only facade, or undefined when unsupported.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityToken/)\<`T`\>

#### Returns

`T` \| `undefined`

### provide()

> **provide**\<`T`\>(`token`, `implementation`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L43)

Duplicate id/version ownership is rejected.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityToken/)\<`T`\>

##### implementation

`T`

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
