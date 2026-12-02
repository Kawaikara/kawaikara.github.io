---
title: "SiteCookieStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site cookie store contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieStore.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:112](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L112)

Describes the site cookie store contract.

## Methods

### clear()

> **clear**(`options`): `Promise`\<`number`\>

Defined in: [packages/site-api/src/SiteContext.ts:120](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L120)

Remove cookies in the requested domain scope, optionally limited to names, and
return the removal count. Omitted names includes all cookies in that scope. This
does not clear localStorage or other site data.

#### Parameters

##### options

[`SiteCookieClearOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieClearOptions/)

#### Returns

`Promise`\<`number`\>

### list()

> **list**(`options`): `Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/)[]\>

Defined in: [packages/site-api/src/SiteContext.ts:114](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L114)

Returns cookie names and domains only. Cookie values are never exposed.

#### Parameters

##### options

[`SiteCookieQuery`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieQuery/)

#### Returns

`Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/)[]\>
