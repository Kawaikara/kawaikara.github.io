---
title: "SiteCookieStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:104"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieStore.md"
symbolKind: "Interface"
---
Describes the site cookie store contract.

## Methods

### clear()

> **clear**(`options`): `Promise`\<`number`\>

Defined in: [packages/site-api/src/SiteContext.ts:108](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L108)

Clears the operation.

#### Parameters

##### options

[`SiteCookieClearOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieClearOptions/)

#### Returns

`Promise`\<`number`\>

### list()

> **list**(`options`): `Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/)[]\>

Defined in: [packages/site-api/src/SiteContext.ts:106](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L106)

Returns cookie names and domains only. Cookie values are never exposed.

#### Parameters

##### options

[`SiteCookieQuery`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieQuery/)

#### Returns

`Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/)[]\>
