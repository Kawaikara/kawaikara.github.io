---
title: "PluginActionsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Explicit namespaced action IDs; duplicate owners are rejected."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginActionsAPI.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:63](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L63)

Explicit namespaced action IDs; duplicate owners are rejected.

## Extends

- [`SiteActions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/)

## Methods

### createUrl()

> **createUrl**(`action`): `string`

Defined in: [packages/site-api/src/SiteContext.ts:130](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L130)

Create a host-routed action URL for a stable action id. Navigating the page to
it dispatches a registered Plugin action or Provider.onAction; this call only
creates the URL and does not execute the action.

#### Parameters

##### action

`string`

#### Returns

`string`

#### Inherited from

[`SiteActions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/).[`createUrl`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/#createurl)

### register()

> **register**(`id`, `handler`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:65](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L65)

Register a handled action without overriding Provider or Electron methods.

#### Parameters

##### id

`string`

##### handler

() => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
