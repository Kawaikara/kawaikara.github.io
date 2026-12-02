---
title: "setRequestHeader()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Mutate the supplied header dictionary, reusing the first existing case-insensitive name when present. Does not send a request or validate header values; callers own the dictionary and destination policy."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/setRequestHeader.md"
symbolKind: "Function"
---
> **setRequestHeader**(`headers`, `name`, `value`): `void`

Defined in: [packages/site-api/src/SiteUtilities.ts:101](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L101)

Mutate the supplied header dictionary, reusing the first existing
case-insensitive name when present. Does not send a request or validate header
values; callers own the dictionary and destination policy.

## Parameters

### headers

`Record`\<`string`, `string`\>

### name

`string`

### value

`string`

## Returns

`void`
