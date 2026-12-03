---
title: "serializePageInjectionWithOptions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Serialize a function invocation with options encoded by JSON.stringify. Does not execute it or capture its closure. Options must be JSON-safe: cycles and bigint throw, and unsupported object values follow JSON serialization rules."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/serializePageInjectionWithOptions.md"
symbolKind: "Function"
---
> **serializePageInjectionWithOptions**\<`T`\>(`entryPoint`, `options`): `string`

Defined in: [packages/site-api/src/SiteUtilities.ts:169](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L169)

Serialize a function invocation with options encoded by JSON.stringify. Does not
execute it or capture its closure. Options must be JSON-safe: cycles and bigint
throw, and unsupported object values follow JSON serialization rules.

## Type Parameters

### T

`T`

## Parameters

### entryPoint

(`options`) => `unknown`

### options

`T`

## Returns

`string`
