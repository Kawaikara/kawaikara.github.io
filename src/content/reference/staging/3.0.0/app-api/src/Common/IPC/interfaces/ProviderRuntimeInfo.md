---
title: "ProviderRuntimeInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the provider runtime info contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ProviderRuntimeInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:320](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L320)

Describes the provider runtime info contract.

## Properties

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:328](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L328)

The description value.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:324](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L324)

The ID value.

***

### plugins?

> `readonly` `optional` **plugins?**: readonly [`PluginRuntimeState`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/"><code>readonly PluginRuntimeState[]</code></a></span>

Defined in: [src/Common/IPC.ts:322](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L322)

Desired and actual state of the Plugins attached to this Provider.

***

### settings

> `readonly` **settings**: readonly [`ProviderSettingCategoryDescriptor`](/api/staging/3.0.0/app/Common/IPC/InternalDeclarations/interfaces/ProviderSettingCategoryDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/InternalDeclarations/interfaces/ProviderSettingCategoryDescriptor/"><code>readonly ProviderSettingCategoryDescriptor[]</code></a></span>

Defined in: [src/Common/IPC.ts:330](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L330)

The settings value.

***

### shortFormVideo?

> `readonly` `optional` **shortFormVideo?**: [`ShortFormVideoDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ShortFormVideoDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ShortFormVideoDescriptor/"><code>ShortFormVideoDescriptor</code></a></span>

Defined in: [src/Common/IPC.ts:332](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L332)

The short form video value.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:326](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L326)

The title value.
