---
title: "plugin()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "Mark a Plugin constructor with immutable metadata and copied providerIds/panels arrays. Throws for a blank Plugin id. Returns the same constructor without activating it; the id must match the owning Plugin manifest."
displayPath: "Decorators"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Decorators/functions/plugin.md"
symbolKind: "Function"
---
> **plugin**(`metadata`): \<`T`\>(`target`) => `T`

Defined in: [packages/site-api/src/Decorators.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Decorators.ts#L49)

Mark a Plugin constructor with immutable metadata and copied providerIds/panels
arrays. Throws for a blank Plugin id. Returns the same constructor without
activating it; the id must match the owning Plugin manifest.

## Parameters

### metadata

[`PluginMetadata`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginMetadata/)

## Returns

\<`T`\>(`target`) => `T`
