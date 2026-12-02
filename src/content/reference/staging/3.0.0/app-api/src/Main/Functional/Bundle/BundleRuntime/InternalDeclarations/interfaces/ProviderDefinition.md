---
title: "ProviderDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One Provider directory and the code loaded from its manifest entry."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDefinition.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:204](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L204)

One Provider directory and the code loaded from its manifest entry.

## Properties

### localization?

> `readonly` `optional` **localization?**: `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, Readonly&lt;Record&lt;string, string&gt;&gt;&gt;&gt;</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:210](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L210)

Validated locale messages loaded from descriptors.locale.resource.

### manifest

> `readonly` **manifest**: [`ProviderManifest`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderManifest/"><code>ProviderManifest</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:206](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L206)

The manifest value.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:212](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L212)

Plugins physically owned by this Provider and scoped to it.

***

### provider

> `readonly` **provider**: [`ProviderConstructor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderConstructor/"><code>ProviderConstructor</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:208](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L208)

The provider value.
