---
title: "loadConstructor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Selects a Provider or Plugin constructor from a trusted installed Bundle entry."
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/functions/loadConstructor.md"
symbolKind: "Function"
---
> **loadConstructor**\<`T`\>(`entryPath`, `namedExport`): `T`

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:458](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/BundleRuntime.ts#L458)

Selects a Provider or Plugin constructor from a trusted installed Bundle entry.

## Type Parameters

### T

`T` *extends* [`ProviderConstructor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderConstructor/) \| [`PluginConstructor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/PluginConstructor/)

## Parameters

### entryPath

`string`

### namedExport

`"plugin"` \| `"provider"`

## Returns

`T`
