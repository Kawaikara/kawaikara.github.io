---
title: "PluginActionsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Defined in: packages/site-api/src/PluginAPI.ts:63"
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginActionsAPI.md"
symbolKind: "Interface"
---
Explicit namespaced action IDs; duplicate owners are rejected.

## Extends

- [`SiteActions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/)

## Methods

### createUrl()

> **createUrl**(`action`): `string`

Defined in: [packages/site-api/src/SiteContext.ts:114](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L114)

Creates the URL.

#### Parameters

##### action

`string`

#### Returns

`string`

#### Inherited from

[`SiteActions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/).[`createUrl`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/#createurl)

### register()

> **register**(`id`, `handler`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:65](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L65)

Register a handled action without overriding Provider or Electron methods.

#### Parameters

##### id

`string`

##### handler

() => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
