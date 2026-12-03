---
title: "resolveLocaleVariant()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Select the ko or ja variant from the locale’s case-insensitive language subtag, accepting hyphen and underscore separators. Missing variants and all other languages use default. Values are returned by reference, not copied."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/resolveLocaleVariant.md"
symbolKind: "Function"
---
> **resolveLocaleVariant**\<`T`\>(`locale`, `variants`): `T`

Defined in: [packages/site-api/src/SiteUtilities.ts:138](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L138)

Select the ko or ja variant from the locale’s case-insensitive language subtag,
accepting hyphen and underscore separators. Missing variants and all other
languages use default. Values are returned by reference, not copied.

## Type Parameters

### T

`T`

## Parameters

### locale

`string` \| `undefined`

### variants

#### default

`T`

The default value.

#### ja?

`T`

The ja value.

#### ko?

`T`

The ko value.

## Returns

`T`
