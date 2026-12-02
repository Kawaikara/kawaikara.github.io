---
title: "PluginNetworkAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "App-managed request hooks. Higher priority runs first; cancellation always wins."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginNetworkAPI.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L52)

App-managed request hooks. Higher priority runs first; cancellation always wins.

## Methods

### onBeforeRequest()

> **onBeforeRequest**(`handler`, `priority?`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/PluginAPI.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L54)

Hooks observe the original request; the first redirect wins.

#### Parameters

##### handler

(`request`) => [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

##### priority?

`number`

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
