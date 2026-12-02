---
title: "PluginMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Functional"
description: "Describes the plugin metadata contract."
displayPath: "Functional/PluginMetadata/InternalDeclarations"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginMetadata.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L68)

Describes the plugin metadata contract.

## Properties

### activation?

> `readonly` `optional` **activation?**: [`ProviderBooleanSettingDescriptor`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderBooleanSettingDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderBooleanSettingDescriptor/"><code>ProviderBooleanSettingDescriptor</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:70](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L70)

Localized activation switch; omitted keys default to plugins.<id>.enabled.

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:78](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L78)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:74](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L74)

The ID value.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:76](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L76)

The name value.

***

### panels?

> `readonly` `optional` **panels?**: readonly [`PluginViewPanelDescriptor`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginViewPanelDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginViewPanelDescriptor/"><code>readonly PluginViewPanelDescriptor[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L82)

Sandboxed panels added to the selected Provider's shared PluginView area.

***

### providerIds?

> `readonly` `optional` **providerIds?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:80](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L80)

Omit to activate a Bundle-level Plugin for every Provider.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`ProviderSettingDescriptor`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderSettingDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderSettingDescriptor/"><code>readonly ProviderSettingDescriptor[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:72](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L72)

Plugin-owned settings, scoped by Provider; keys must be unique.
