---
title: "ProviderItemListSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the provider item list setting descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderItemListSettingDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:139](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L139)

Describes the provider item list setting descriptor contract.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L124)

The description value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

### emptyText?

> `readonly` `optional` **emptyText?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:144](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L144)

The empty text value.

***

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L120)

The key value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`key`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#key)

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L122)

The title value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`title`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#title)

***

### type

> `readonly` **type**: `"item-list"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;item-list&quot;</code></span>

Defined in: [packages/site-api/src/Provider.ts:142](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L142)

The type value.
