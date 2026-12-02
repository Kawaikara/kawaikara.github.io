---
title: "isSiteLoginNavigation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Recognize login navigation by HTTP(S) host and pathname. Hosts include subdomains and ignore a leading www.; each path matches exactly or followed by a slash. Invalid URLs and non-web schemes return false; query strings do not affect matching."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteUtilities/functions/isSiteLoginNavigation.md"
symbolKind: "Function"
---
> **isSiteLoginNavigation**(`value`, `hosts`, `paths`): `boolean`

Defined in: [packages/site-api/src/SiteUtilities.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteUtilities.ts#L68)

Recognize login navigation by HTTP(S) host and pathname. Hosts include
subdomains and ignore a leading www.; each path matches exactly or followed by a
slash. Invalid URLs and non-web schemes return false; query strings do not
affect matching.

## Parameters

### value

`string`

### hosts

readonly `string`[]

### paths

readonly `string`[]

## Returns

`boolean`
