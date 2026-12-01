---
title: "loadConstructor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/BundleRuntime.ts:461"
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/functions/loadConstructor.md"
symbolKind: "Function"
---
> **loadConstructor**\<`T`\>(`entryPath`, `namedExport`): `T`

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:461](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/BundleRuntime.ts#L461)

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
