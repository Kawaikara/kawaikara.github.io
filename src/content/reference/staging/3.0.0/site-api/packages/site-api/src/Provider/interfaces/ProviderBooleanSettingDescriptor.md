---
title: "ProviderBooleanSettingDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the provider boolean setting descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderBooleanSettingDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:128](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L128)

Describes the provider boolean setting descriptor contract.

## Extends

- [`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:133](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L133)

Whether the default value option is enabled.

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L124)

The description value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`description`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#description)

***

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L120)

The key value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`key`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#key)

***

### reloadOnChange?

> `readonly` `optional` **reloadOnChange?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:135](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L135)

Recreate the Provider and reload its page when this value changes.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L122)

The title value.

#### Inherited from

[`ProviderSettingDescriptorBase`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/).[`title`](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/#title)

***

### type

> `readonly` **type**: `"boolean"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>&quot;boolean&quot;</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:131](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L131)

The type value.
