---
title: "provider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "Mark a Provider constructor with a frozen copy of runtime metadata. Returns the same constructor; it does not instantiate the Provider or grant manifest permissions. The metadata property is non-writable and non-configurable."
displayPath: "Decorators"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Decorators/functions/provider.md"
symbolKind: "Function"
---
> **provider**(`metadata?`): \<`T`\>(`target`) => `T`

Defined in: [packages/site-api/src/Decorators.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Decorators.ts#L18)

Mark a Provider constructor with a frozen copy of runtime metadata. Returns the
same constructor; it does not instantiate the Provider or grant manifest
permissions. The metadata property is non-writable and non-configurable.

## Parameters

### metadata?

[`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderDecoratorMetadata/) = `{}`

## Returns

\<`T`\>(`target`) => `T`
