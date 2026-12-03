---
title: "builtinPluginMetadata()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Functional"
description: "Preserve existing preference keys while moving ownership to registered Plugins."
displayPath: "Functional/PluginMetadata"
section: "builtin-sites"
sourceRef: "549a353"
sourcePath: "packages/builtin-sites/src/Functional/PluginMetadata/functions/builtinPluginMetadata.md"
symbolKind: "Function"
---
> **builtinPluginMetadata**(`id`, `key`, `resource`, `settings?`): [`PluginMetadata`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginMetadata/)

Defined in: [packages/builtin-sites/src/Functional/PluginMetadata.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Functional/PluginMetadata.ts#L9)

Preserve existing preference keys while moving ownership to registered Plugins.

## Parameters

### id

`string`

### key

`string`

### resource

[`ProviderLocaleResource`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocaleResource/)

### settings?

readonly [`ProviderSettingDescriptor`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderSettingDescriptor/)[] = `[]`

## Returns

[`PluginMetadata`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginMetadata/)
