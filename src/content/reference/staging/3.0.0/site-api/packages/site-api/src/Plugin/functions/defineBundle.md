---
title: "defineBundle()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Create the programmatic Bundle definition with kind set to bundle and omitted Plugins defaulted to an empty array. Rejects an empty Provider list. Copies and freezes owned collections; archive installation still performs full manifest and permission validation."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/functions/defineBundle.md"
symbolKind: "Function"
---
> **defineBundle**(`definition`): [`BundleDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/)

Defined in: [packages/site-api/src/Plugin.ts:411](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L411)

Create the programmatic Bundle definition with kind set to bundle and omitted
Plugins defaulted to an empty array. Rejects an empty Provider list. Copies and
freezes owned collections; archive installation still performs full manifest and
permission validation.

## Parameters

### definition

`Omit`\<[`BundleDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/), `"plugins"` \| `"kind"`\> & `object`

## Returns

[`BundleDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/)
