---
title: "serializePageInjection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Turn a self-contained function into a JavaScript invocation string for page.execute or page.register. Does not execute it. Closures and imports are not captured; all DOM dependencies must be available in the page world."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/serializePageInjection.md"
symbolKind: "Function"
---
> **serializePageInjection**(`entryPoint`): `string`

Defined in: [packages/site-api/src/SiteUtilities.ts:160](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L160)

Turn a self-contained function into a JavaScript invocation string for
page.execute or page.register. Does not execute it. Closures and imports are not
captured; all DOM dependencies must be available in the page world.

## Parameters

### entryPoint

() => `unknown`

## Returns

`string`
