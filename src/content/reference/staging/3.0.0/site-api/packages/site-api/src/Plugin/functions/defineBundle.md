---
title: "defineBundle()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Create the programmatic Bundle definition with kind set to bundle and omitted Plugins defaulted to an empty array. Rejects a Bundle with neither Providers nor Plugins. Copies and freezes owned collections; archive installation still performs full manifest and permission validation."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/functions/defineBundle.md"
symbolKind: "Function"
---
> **defineBundle**(`definition`): [`BundleDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/)

Defined in: [packages/site-api/src/Plugin.ts:414](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L414)

Create the programmatic Bundle definition with kind set to bundle and omitted
Plugins defaulted to an empty array. Rejects a Bundle with neither Providers nor
Plugins. Copies and freezes owned collections; archive installation still
performs full manifest and permission validation.

## Parameters

### definition

`Omit`\<[`BundleDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/), `"plugins"` \| `"kind"`\> & `object`

## Returns

[`BundleDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/)
