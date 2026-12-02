---
title: "ProviderSelectSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Functional"
description: "Defines the provider setting descriptor type."
displayPath: "Functional/PluginMetadata/InternalDeclarations"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSelectSettingDescriptor.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:105](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L105)

Defines the provider setting descriptor type.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:109](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L109)

Value used when persisted data is absent or invalid.

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:86](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L86)

The description value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

***

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:82](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L82)

The key value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`key`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#key)

***

### options

> `readonly` **options**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:111](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L111)

Stable values and Bundle-localized display names.

***

### reloadOnChange?

> `readonly` `optional` **reloadOnChange?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:118](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L118)

Optional compatibility behavior for document patches.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:84](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L84)

The title value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`title`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#title)

***

### type

> `readonly` **type**: `"select"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;select&quot;</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:107](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L107)

Single-choice control rendered by the App.
