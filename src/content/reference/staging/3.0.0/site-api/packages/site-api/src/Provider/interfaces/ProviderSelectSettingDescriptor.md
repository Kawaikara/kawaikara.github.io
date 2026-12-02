---
title: "ProviderSelectSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Defines the provider setting descriptor type."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderSelectSettingDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:148](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L148)

Defines the provider setting descriptor type.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:153](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L153)

Value used when persisted data is absent or invalid.

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L124)

The description value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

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

### options

> `readonly` **options**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:155](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L155)

Stable values and Bundle-localized display names.

***

### reloadOnChange?

> `readonly` `optional` **reloadOnChange?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:162](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L162)

Optional compatibility behavior for document patches.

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

> `readonly` **type**: `"select"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;select&quot;</code></span>

Defined in: [packages/site-api/src/Provider.ts:151](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L151)

Single-choice control rendered by the App.
