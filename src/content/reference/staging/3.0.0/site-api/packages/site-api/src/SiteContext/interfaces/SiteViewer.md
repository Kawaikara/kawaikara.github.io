---
title: "SiteViewer"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site viewer contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteViewer.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:152](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L152)

Describes the site viewer contract.

## Methods

### loadInternalView()

> **loadInternalView**(`viewId`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:164](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L164)

Open an App-owned internal view by its registered id. Requires internal-view
permission; this is not a filesystem path or an arbitrary remote URL.

#### Parameters

##### viewId

`string`

#### Returns

`Promise`\<`void`\>

### loadURL()

> **loadURL**(`url`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:159](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L159)

Navigate the Provider viewer to a URL using the host navigation service.
Requires navigation permission. Resolves after the host load operation; a
rejected navigation must be handled by the caller. This does not guarantee that
asynchronous site content or a player is ready.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`void`\>
