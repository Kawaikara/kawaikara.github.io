---
title: "PluginSettingsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Defined in: packages/site-api/src/PluginAPI.ts:69"
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginSettingsAPI.md"
symbolKind: "Interface"
---
Persisted settings declared by this Plugin, including effective defaults.

## Methods

### get()

> **get**(): [`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

Defined in: [packages/site-api/src/PluginAPI.ts:71](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L71)

Detached snapshot, never the mutable application preference object.

#### Returns

[`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

### onChanged()

> **onChanged**(`listener`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:73](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L73)

Observe saves while active; initial values are available in activate().

#### Parameters

##### listener

(`settings`) => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
