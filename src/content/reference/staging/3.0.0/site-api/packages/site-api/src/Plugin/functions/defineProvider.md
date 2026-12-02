---
title: "defineProvider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Compose a Provider constructor, manifest, locale resources and child Plugins into a frozen definition. Copies owned arrays and locale dictionaries; does not open the viewer or validate an installable archive."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/functions/defineProvider.md"
symbolKind: "Function"
---
> **defineProvider**(`definition`): [`ProviderDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/)

Defined in: [packages/site-api/src/Plugin.ts:368](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L368)

Compose a Provider constructor, manifest, locale resources and child Plugins
into a frozen definition. Copies owned arrays and locale dictionaries; does not
open the viewer or validate an installable archive.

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
