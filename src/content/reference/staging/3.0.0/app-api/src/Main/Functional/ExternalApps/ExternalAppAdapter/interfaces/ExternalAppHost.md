---
title: "ExternalAppHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Host API given to adapter functions; every call enforces current registration/grants."
displayPath: "Main/Functional/ExternalApps/ExternalAppAdapter"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:38](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L38)

Host API given to adapter functions; every call enforces current registration/grants.

## Methods

### getCookies()

> **getCookies**(`permissionId`): `Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L46)

Reads cookies under a declared cookies.read permission and rechecks after the read.

#### Parameters

##### permissionId

`string`

#### Returns

`Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

### getUrl()

> **getUrl**(`permissionId`): `string`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L44)

Reads the invocation URL under a declared resource.url permission.

#### Parameters

##### permissionId

`string`

#### Returns

`string`

***

### hasPermission()

> **hasPermission**(`permissionId`): `boolean`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L42)

Returns whether one declared permission is currently granted for this resource.

#### Parameters

##### permissionId

`string`

#### Returns

`boolean`

***

### isActive()

> **isActive**(): `boolean`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L40)

Checks whether this invocation registration and Provider scope remain current.

#### Returns

`boolean`
