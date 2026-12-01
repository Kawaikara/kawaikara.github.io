---
title: "PluginNetworkAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Defined in: packages/site-api/src/PluginAPI.ts:52"
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginNetworkAPI.md"
symbolKind: "Interface"
---
App-managed request hooks. Higher priority runs first; cancellation always wins.

## Methods

### onBeforeRequest()

> **onBeforeRequest**(`handler`, `priority?`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:54](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L54)

Hooks observe the original request; the first redirect wins.

#### Parameters

##### handler

(`request`) => [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

##### priority?

`number`

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
