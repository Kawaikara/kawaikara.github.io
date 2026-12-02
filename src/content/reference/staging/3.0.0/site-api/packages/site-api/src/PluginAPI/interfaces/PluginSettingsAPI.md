---
title: "PluginSettingsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Persisted settings declared by this Plugin, including effective defaults."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginSettingsAPI.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:69](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L69)

Persisted settings declared by this Plugin, including effective defaults.

## Methods

### get()

> **get**(): [`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

Defined in: [packages/site-api/src/PluginAPI.ts:71](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L71)

Detached snapshot, never the mutable application preference object.

#### Returns

[`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

### onChanged()

> **onChanged**(`listener`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:73](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L73)

Observe saves while active; initial values are available in activate().

#### Parameters

##### listener

(`settings`) => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
