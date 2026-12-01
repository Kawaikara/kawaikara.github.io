---
title: "BundleDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:230"
displayPath: "Main/Manager/ProviderManager/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition.md"
symbolKind: "Interface"
---
The only installable extension unit. A Bundle must contain one or more
Providers. Bundle-level Plugins may be global or filtered with providerIds.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:246](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L246)

The API version value.

### browserProfiles?

> `readonly` `optional` **browserProfiles?**: readonly [`BundleBrowserProfileDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/BundleBrowserProfileDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/BundleBrowserProfileDescriptor/"><code>readonly BundleBrowserProfileDescriptor[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:252](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L252)

The browser profiles value.

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:238](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L238)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:234](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L234)

The ID value.

***

### kind

> `readonly` **kind**: `"bundle"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bundle&quot;</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:232](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L232)

The kind value.

***

### locale?

> `readonly` `optional` **locale?**: [`BundleLocaleDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/BundleLocaleDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/BundleLocaleDescriptor/"><code>BundleLocaleDescriptor</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:250](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L250)

The locale value.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:236](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L236)

The name value.

***

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:248](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L248)

The permissions value.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:256](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L256)

The plugins value.

***

### providers

> `readonly` **providers**: readonly \[[`ProviderDefinition`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDefinition/), [`ProviderDefinition`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDefinition/)\]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDefinition/"><code>readonly [ProviderDefinition, ProviderDefinition]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:254](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L254)

The providers value.

***

### update?

> `readonly` `optional` **update?**: [`BundleUpdateDefinition`](/api/staging/3.0.0/app/Main/Manager/BundleManager/InternalDeclarations/type-aliases/BundleUpdateDefinition/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleManager/InternalDeclarations/type-aliases/BundleUpdateDefinition/"><code>BundleUpdateDefinition</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:242](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L242)

The update value.

***

### ~~updateUrl?~~

> `readonly` `optional` **updateUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:244](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L244)

#### Deprecated

Use update instead.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:240](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L240)

The version value.
