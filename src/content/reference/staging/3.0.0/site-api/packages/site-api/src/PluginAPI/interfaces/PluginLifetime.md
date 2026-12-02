---
title: "PluginLifetime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "App revokes authority before asynchronous Plugin cleanup."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginLifetime.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L79)

App revokes authority before asynchronous Plugin cleanup.

## Properties

### signal

> `readonly` **signal**: `AbortSignal`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortSignal</code></span>

Defined in: [packages/site-api/src/PluginAPI.ts:81](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L81)

Aborted on disable, failed activation, and Provider retirement.

## Methods

### track()

> **track**\<`T`\>(`disposable`): `T`

Defined in: [packages/site-api/src/PluginAPI.ts:83](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L83)

Cleanup is tracked even if a Plugin forgets to implement deactivate().

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

#### Parameters

##### disposable

`T`

#### Returns

`T`
