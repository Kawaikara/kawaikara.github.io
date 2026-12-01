---
title: "defineProvider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defined in: packages/site-api/src/Plugin.ts:340"
displayPath: "Plugin"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Plugin/functions/defineProvider.md"
symbolKind: "Function"
---
> **defineProvider**(`definition`): [`ProviderDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/)

Defined in: [packages/site-api/src/Plugin.ts:340](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L340)

Performs the define provider operation.

## Parameters

### definition

#### localization?

`Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>

The localization value.

#### manifest

[`ProviderManifest`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifest/)

The manifest value.

#### plugins?

readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)[]

The plugins value.

#### provider

[`ProviderConstructor`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/)

The provider value.

## Returns

[`ProviderDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/)
