---
title: "SiteActions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site actions contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteActions.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L124)

Describes the site actions contract.

## Extended by

- [`PluginActionsAPI`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginActionsAPI/)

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
