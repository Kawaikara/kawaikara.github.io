---
title: "PluginLifetime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Defined in: packages/site-api/src/PluginAPI.ts:79"
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginLifetime.md"
symbolKind: "Interface"
---
App revokes authority before asynchronous Plugin cleanup.

## Properties

### signal

> `readonly` **signal**: `AbortSignal`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortSignal</code></span>

Defined in: [packages/site-api/src/PluginAPI.ts:81](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L81)

Aborted on disable, failed activation, and Provider retirement.

## Methods

### track()

> **track**\<`T`\>(`disposable`): `T`

Defined in: [packages/site-api/src/PluginAPI.ts:83](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L83)

Cleanup is tracked even if a Plugin forgets to implement deactivate().

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

#### Parameters

##### disposable

`T`

#### Returns

`T`
