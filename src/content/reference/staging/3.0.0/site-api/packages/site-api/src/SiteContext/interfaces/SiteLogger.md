---
title: "SiteLogger"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site logger contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteLogger.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:247](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L247)

Describes the site logger contract.

## Methods

### debug()

> **debug**(`message`, ...`args`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:252](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L252)

Record diagnostic details under this integration’s log scope at debug level.
Keep arguments small and omit credentials, cookies and full injected source.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

### error()

> **error**(`message`, ...`args`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:267](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L267)

Record a failed operation under this integration’s log scope. This does not
replace throwing or returning a failure when the caller needs that outcome.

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

Defined in: [packages/site-api/src/SiteContext.ts:257](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L257)

Record a normal lifecycle or user-action milestone under this integration’s log
scope. Do not log every animation frame or repeated polling iteration.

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

Defined in: [packages/site-api/src/SiteContext.ts:262](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L262)

Record a recoverable failure or degraded feature with useful operation context.
Logging does not throw or retry the operation on the caller’s behalf.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`
