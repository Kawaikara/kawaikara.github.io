---
title: "getProviderMetadata()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "Read the constructor metadata installed by @provider, or undefined when no marker is found. Returns the stored object, not a mutable copy or manifest-merged definition."
displayPath: "Decorators"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Decorators/functions/getProviderMetadata.md"
symbolKind: "Function"
---
> **getProviderMetadata**(`target`): [`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderDecoratorMetadata/) \| `undefined`

Defined in: [packages/site-api/src/Decorators.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Decorators.ts#L36)

Read the constructor metadata installed by @provider, or undefined when no
marker is found. Returns the stored object, not a mutable copy or
manifest-merged definition.

## Parameters

### target

[`ProviderConstructor`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/)

## Returns

[`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderDecoratorMetadata/) \| `undefined`
