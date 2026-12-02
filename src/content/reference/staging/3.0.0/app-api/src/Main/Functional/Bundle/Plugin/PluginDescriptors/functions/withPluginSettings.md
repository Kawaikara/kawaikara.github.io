---
title: "withPluginSettings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Compose UI from registered Plugins; Providers never manufacture fake Plugin switches."
displayPath: "Main/Functional/Bundle/Plugin/PluginDescriptors"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Plugin/PluginDescriptors/functions/withPluginSettings.md"
symbolKind: "Function"
---
> **withPluginSettings**(`metadata`, `plugins`): [`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Defined in: [src/Main/Functional/Bundle/Plugin/PluginDescriptors.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/PluginDescriptors.ts#L52)

Compose UI from registered Plugins; Providers never manufacture fake Plugin switches.

## Parameters

### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

### plugins

readonly [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)[]

## Returns

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)
