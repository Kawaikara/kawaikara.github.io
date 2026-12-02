---
title: "ExternalAppLaunchContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Permission-checked resources available while preparing an application handoff."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppLaunchContext.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:115](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L115)

Permission-checked resources available while preparing an application handoff.

## Properties

### callback

> `readonly` **callback**: [`ExternalAppCallback`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppCallback/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppCallback/"><code>ExternalAppCallback</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:117](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L117)

Callback capability for the receiving external app.

## Methods

### getUrl()

> **getUrl**(`permissionId`): `string`

Defined in: [packages/site-api/src/ExternalApps.ts:121](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L121)

Reads the invocation URL after rechecking its resource.url grant.

#### Parameters

##### permissionId

`string`

#### Returns

`string`

### hasPermission()

> **hasPermission**(`permissionId`): `boolean`

Defined in: [packages/site-api/src/ExternalApps.ts:119](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L119)

Checks the current grant for a declared permission.

#### Parameters

##### permissionId

`string`

#### Returns

`boolean`
