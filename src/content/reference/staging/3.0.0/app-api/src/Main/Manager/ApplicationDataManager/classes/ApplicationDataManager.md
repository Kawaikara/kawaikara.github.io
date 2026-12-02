---
title: "ApplicationDataManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates application data behavior."
displayPath: "Main/Manager/ApplicationDataManager"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/ApplicationDataManager.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L20)

Coordinates application data behavior.

## Constructors

### Constructor

> **new ApplicationDataManager**(`sites`): `ApplicationDataManager`

Defined in: [src/Main/Manager/ApplicationDataManager.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L27)

Creates an instance of ApplicationDataManager.

#### Parameters

##### sites

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

The sites value.

#### Returns

`ApplicationDataManager`

## Properties

### locationChangePending

> `private` **locationChangePending**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L24)

Serializes location pick/apply interactions.

### relaunchScheduled

> `private` **relaunchScheduled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L22)

The relaunch scheduled value.

***

### sites

> `private` `readonly` **sites**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L29)

The sites value.

## Methods

### changeLocation()

> **changeLocation**(`input`, `locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L51)

Confirm the exact effective root, write the locator, then restart normally.

#### Parameters

##### input

`string`

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

***

### clearAllBrowserProfiles()

> **clearAllBrowserProfiles**(`locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:162](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L162)

Clears the all browser profiles.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

***

### clearApplicationCache()

> **clearApplicationCache**(`locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:140](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L140)

Clears the application cache.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

***

### clearBrowserProfile()

> **clearBrowserProfile**(`profileId`, `locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:98](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L98)

Clears the browser profile.

#### Parameters

##### profileId

`string`

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

***

### clearIsolatedSite()

> **clearIsolatedSite**(`siteId`, `locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:118](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L118)

Clears the isolated site.

#### Parameters

##### siteId

`string`

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

***

### getLocation()

> **getLocation**(): [`ApplicationDataLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationDataLocation/) \| `undefined`

Defined in: [src/Main/Manager/ApplicationDataManager.ts:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L33)

Exposes Windows-only data storage capability to the app-owned UI.

#### Returns

[`ApplicationDataLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationDataLocation/) \| `undefined`

***

### resetApplication()

> **resetApplication**(`locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:181](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L181)

Resets the application.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

***

### scheduleRelaunch()

> `private` **scheduleRelaunch**(): `void`

Defined in: [src/Main/Manager/ApplicationDataManager.ts:197](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L197)

Schedules the relaunch.

#### Returns

`void`

***

### selectLocation()

> **selectLocation**(`locale`): `Promise`\<`string` \| `undefined`\>

Defined in: [src/Main/Manager/ApplicationDataManager.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ApplicationDataManager.ts#L38)

Uses Explorer's folder picker without modifying any data.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<`string` \| `undefined`\>
