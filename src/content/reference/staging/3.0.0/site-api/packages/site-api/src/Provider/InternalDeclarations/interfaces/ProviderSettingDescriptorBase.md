---
title: "ProviderSettingDescriptorBase"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the provider setting descriptor base contract."
displayPath: "Provider/InternalDeclarations"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:118](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L118)

Describes the provider setting descriptor base contract.

## Extended by

- [`ProviderBooleanSettingDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderBooleanSettingDescriptor/)
- [`ProviderItemListSettingDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderItemListSettingDescriptor/)
- [`ProviderSelectSettingDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSelectSettingDescriptor/)

## Properties

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L124)

The description value.

### key

> `readonly` **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:120](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L120)

The key value.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:122](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L122)

The title value.
