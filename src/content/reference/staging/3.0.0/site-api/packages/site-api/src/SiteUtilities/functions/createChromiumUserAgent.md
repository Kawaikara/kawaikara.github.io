---
title: "createChromiumUserAgent()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Remove whitespace-prefixed Electron/version and kawaikara/version tokens from a user-agent string, then trim it. Other tokens remain unchanged; this does not invent a Chrome version or alter request headers by itself."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/createChromiumUserAgent.md"
symbolKind: "Function"
---
> **createChromiumUserAgent**(`userAgent`): `string`

Defined in: [packages/site-api/src/SiteUtilities.ts:117](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L117)

Remove whitespace-prefixed Electron/version and kawaikara/version tokens from a
user-agent string, then trim it. Other tokens remain unchanged; this does not
invent a Chrome version or alter request headers by itself.

## Parameters

### userAgent

`string`

## Returns

`string`
