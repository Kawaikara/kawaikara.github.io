---
title: "SiteLogger"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:198"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteLogger.md"
symbolKind: "Interface"
---
Describes the site logger contract.

## Methods

### debug()

> **debug**(`message`, ...`args`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:200](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L200)

Performs the debug operation.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

### error()

> **error**(`message`, ...`args`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:206](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L206)

Performs the error operation.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

***

### info()

> **info**(`message`, ...`args`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:202](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L202)

Performs the info operation.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

***

### warn()

> **warn**(`message`, ...`args`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:204](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L204)

Performs the warn operation.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`
